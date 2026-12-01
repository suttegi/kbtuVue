import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

const TOKEN_KEY = 'token';

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem(TOKEN_KEY));
  const username = ref(localStorage.getItem('username') ?? '');

  const isAuth = computed(() => !!token.value);

  async function login(name: string, password: string) {
    const res = await fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: name, password }),
    });

    if (!res.ok) throw new Error('invalid username or password');

    const data = (await res.json()) as { accessToken: string; username: string };
    token.value = data.accessToken;
    username.value = data.username;
    localStorage.setItem(TOKEN_KEY, data.accessToken);
    localStorage.setItem('username', data.username);
  }

  function logout() {
    token.value = null;
    username.value = '';
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem('username');
  }

  return { token, username, isAuth, login, logout };
});

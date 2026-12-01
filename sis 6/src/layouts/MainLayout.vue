<template>
  <a-layout class="layout">
    <a-layout-header class="header">
      <span class="logo">todo</span>
      <a-space>
        <span class="logo">{{ auth.username }}</span>
        <a-button @click="toggle">{{ isDark ? 'light' : 'dark' }}</a-button>
        <a-button danger @click="logout">logout</a-button>
      </a-space>
    </a-layout-header>

    <a-layout-content class="content">
      <router-view />
    </a-layout-content>
  </a-layout>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useDarkMode } from '@/composables/useDarkMode';
import { useAuthStore } from '@/stores/auth';

const { isDark, toggle } = useDarkMode();
const auth = useAuthStore();
const router = useRouter();

async function logout() {
  auth.logout();
  await router.push('/login');
}
</script>

<style scoped>
.layout {
  min-height: 100vh;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
}

.logo {
  color: #fff;
  font-size: 20px;
  font-weight: 600;
}

.content {
  padding: 24px 16px;
}
</style>

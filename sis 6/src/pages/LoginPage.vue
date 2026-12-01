<template>
  <a-layout class="login">
    <a-card title="login" class="card">
      <a-form layout="vertical" :model="form" @finish="submit">
        <a-form-item label="username" name="username" :rules="[{ required: true }]">
          <a-input v-model:value="form.username" />
        </a-form-item>
        <a-form-item label="password" name="password" :rules="[{ required: true }]">
          <a-input-password v-model:value="form.password" />
        </a-form-item>
        <a-alert v-if="error" :message="error" type="error" class="error" />
        <a-button type="primary" html-type="submit" :loading="loading" block>login</a-button>
      </a-form>
    </a-card>
  </a-layout>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

const form = reactive({ username: 'emilys', password: 'emilyspass' });
const loading = ref(false);
const error = ref('');

async function submit() {
  loading.value = true;
  error.value = '';
  try {
    await auth.login(form.username, form.password);
    await router.push((route.query.redirect as string) || '/');
  } catch (e) {
    error.value = (e as Error).message;
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.login {
  min-height: 100vh;
  align-items: center;
  justify-content: center;
}

.card {
  width: 100%;
  max-width: 360px;
}

.error {
  margin-bottom: 16px;
}
</style>

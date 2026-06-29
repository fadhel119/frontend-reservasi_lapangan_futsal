<template>
  <div class="auth-page">
    <div class="auth-card card">
      <div class="logo-wrap">
        <img src="@/assets/logo.png" alt="Global Futsal Logo" class="logo-img" />
      </div>

      <h1>⚽ Futsal Reservasi</h1>
      <p class="subtitle">Masuk ke akun Anda</p>

      <div class="tab-switch">
        <button :class="{ active: mode === 'pelanggan' }" @click="mode = 'pelanggan'">Pelanggan</button>
        <button :class="{ active: mode === 'admin' }" @click="mode = 'admin'">Admin</button>
      </div>

      <form @submit.prevent="handleLogin">
        <div class="input-group" v-if="mode === 'pelanggan'">
          <label>Email</label>
          <input type="email" v-model="form.identifier" placeholder="nama@email.com" required />
        </div>
        <div class="input-group" v-else>
          <label>Username</label>
          <input type="text" v-model="form.identifier" placeholder="admin" required />
        </div>

        <div class="input-group">
          <label>Password</label>
          <input type="password" v-model="form.password" placeholder="••••••••" required />
        </div>

        <p v-if="error" class="error-text">{{ error }}</p>

        <button type="submit" class="btn btn-primary w-full" :disabled="loading">
          {{ loading ? 'Memproses...' : 'Login' }}
        </button>
      </form>

      <p class="footer-link" v-if="mode === 'pelanggan'">
        Belum punya akun? <router-link to="/register">Daftar di sini</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/store/authStore';

const router = useRouter();
const authStore = useAuthStore();

const mode = ref('pelanggan');
const loading = ref(false);
const error = ref('');

const form = ref({
  identifier: '',
  password: '',
});

const handleLogin = async () => {
  error.value = '';
  loading.value = true;
  try {
    if (mode.value === 'pelanggan') {
      await authStore.loginPelanggan({
        email: form.value.identifier,
        password: form.value.password,
      });
      router.push('/dashboard');
    } else {
      await authStore.loginAdmin({
        username: form.value.identifier,
        password: form.value.password,
      });
      router.push('/admin/dashboard');
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Login gagal, periksa kembali data Anda';
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  padding: 20px;
}

.auth-card {
  width: 100%;
  max-width: 400px;
  padding: 36px;
}

.logo-wrap {
  display: flex;
  justify-content: center;
  margin-bottom: 14px;
}

.logo-img {
  width: 88px;
  height: 88px;
  object-fit: contain;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.15));
}

.auth-card h1 {
  text-align: center;
  font-size: 22px;
  margin-bottom: 4px;
}

.subtitle {
  text-align: center;
  color: var(--gray-400);
  font-size: 13px;
  margin-bottom: 22px;
}

.tab-switch {
  display: flex;
  background: var(--gray-100);
  border-radius: var(--radius);
  padding: 4px;
  margin-bottom: 22px;
}

.tab-switch button {
  flex: 1;
  padding: 8px;
  border: none;
  background: transparent;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  color: var(--gray-600);
}

.tab-switch button.active {
  background: white;
  color: var(--primary-dark);
  box-shadow: var(--shadow);
}

.error-text {
  color: var(--danger);
  font-size: 13px;
  margin-bottom: 12px;
}

.w-full { width: 100%; }

.footer-link {
  text-align: center;
  margin-top: 18px;
  font-size: 13px;
  color: var(--gray-600);
}

.footer-link a {
  color: var(--primary-dark);
  font-weight: 600;
}
</style>
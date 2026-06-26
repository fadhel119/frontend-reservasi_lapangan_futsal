<template>
  <div class="auth-page">
    <div class="auth-card card">
      <h1>⚽ Daftar Akun</h1>
      <p class="subtitle">Buat akun pelanggan baru</p>

      <form @submit.prevent="handleRegister">
        <div class="input-group">
          <label>Nama Lengkap</label>
          <input type="text" v-model="form.nama" required />
        </div>
        <div class="input-group">
          <label>Email</label>
          <input type="email" v-model="form.email" required />
        </div>
        <div class="input-group">
          <label>No. HP</label>
          <input type="text" v-model="form.no_hp" required />
        </div>
        <div class="input-group">
          <label>Alamat</label>
          <textarea v-model="form.alamat" rows="2"></textarea>
        </div>
        <div class="input-group">
          <label>Password</label>
          <input type="password" v-model="form.password" minlength="6" required />
        </div>

        <p v-if="error" class="error-text">{{ error }}</p>

        <button type="submit" class="btn btn-primary w-full" :disabled="loading">
          {{ loading ? 'Memproses...' : 'Daftar' }}
        </button>
      </form>

      <p class="footer-link">
        Sudah punya akun? <router-link to="/login">Masuk di sini</router-link>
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

const loading = ref(false);
const error = ref('');

const form = ref({
  nama: '',
  email: '',
  no_hp: '',
  alamat: '',
  password: '',
});

const handleRegister = async () => {
  error.value = '';
  loading.value = true;
  try {
    await authStore.registerPelanggan(form.value);
    router.push('/dashboard');
  } catch (err) {
    error.value = err.response?.data?.message || 'Registrasi gagal';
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
  max-width: 420px;
  padding: 36px;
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
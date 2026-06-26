<template>
  <div>
    <NavbarUser />
    <div class="container">
      <h1>Profil Saya</h1>

      <div class="card form-card">
        <h3>Informasi Akun</h3>
        <form @submit.prevent="handleUpdateProfil">
          <div class="input-group">
            <label>Nama Lengkap</label>
            <input type="text" v-model="profilForm.nama" required />
          </div>
          <div class="input-group">
            <label>Email</label>
            <input type="email" :value="email" disabled />
          </div>
          <div class="input-group">
            <label>No. HP</label>
            <input type="text" v-model="profilForm.no_hp" required />
          </div>

          <p v-if="profilSuccess" class="success-text">{{ profilSuccess }}</p>
          <p v-if="profilError" class="error-text">{{ profilError }}</p>

          <button type="submit" class="btn btn-primary" :disabled="savingProfil">
            {{ savingProfil ? 'Menyimpan...' : 'Simpan Perubahan' }}
          </button>
        </form>
      </div>

      <div class="card form-card">
        <h3>Ubah Password</h3>
        <form @submit.prevent="handleUpdatePassword">
          <div class="input-group">
            <label>Password Lama</label>
            <input type="password" v-model="passwordForm.password_lama" required />
          </div>
          <div class="input-group">
            <label>Password Baru</label>
            <input type="password" v-model="passwordForm.password_baru" minlength="6" required />
          </div>

          <p v-if="passwordSuccess" class="success-text">{{ passwordSuccess }}</p>
          <p v-if="passwordError" class="error-text">{{ passwordError }}</p>

          <button type="submit" class="btn btn-primary" :disabled="savingPassword">
            {{ savingPassword ? 'Menyimpan...' : 'Ubah Password' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '@/store/authStore';
import authService from '@/services/authService';
import NavbarUser from '@/components/common/NavbarUser.vue';

const authStore = useAuthStore();

const email = ref('');
const profilForm = ref({ nama: '', no_hp: '' });
const passwordForm = ref({ password_lama: '', password_baru: '' });

const profilError = ref('');
const profilSuccess = ref('');
const savingProfil = ref(false);

const passwordError = ref('');
const passwordSuccess = ref('');
const savingPassword = ref(false);

onMounted(async () => {
  const res = await authService.getProfil();
  profilForm.value.nama = res.data.nama;
  profilForm.value.no_hp = res.data.no_hp;
  email.value = res.data.email;
});

const handleUpdateProfil = async () => {
  profilError.value = '';
  profilSuccess.value = '';
  savingProfil.value = true;
  try {
    await authService.updateProfil(profilForm.value);
    authStore.updateUserLocal({ nama: profilForm.value.nama });
    profilSuccess.value = 'Profil berhasil diperbarui';
  } catch (err) {
    profilError.value = err.response?.data?.message || 'Gagal memperbarui profil';
  } finally {
    savingProfil.value = false;
  }
};

const handleUpdatePassword = async () => {
  passwordError.value = '';
  passwordSuccess.value = '';
  savingPassword.value = true;
  try {
    await authService.updatePassword(passwordForm.value);
    passwordSuccess.value = 'Password berhasil diperbarui';
    passwordForm.value = { password_lama: '', password_baru: '' };
  } catch (err) {
    passwordError.value = err.response?.data?.message || 'Gagal memperbarui password';
  } finally {
    savingPassword.value = false;
  }
};
</script>

<style scoped>
.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 28px 20px;
}

.container h1 {
  font-size: 20px;
  margin-bottom: 20px;
}

.form-card {
  margin-bottom: 18px;
}

.form-card h3 {
  font-size: 15px;
  margin-bottom: 16px;
}

.error-text {
  color: var(--danger);
  font-size: 13px;
  margin-bottom: 12px;
}

.success-text {
  color: var(--primary-dark);
  font-size: 13px;
  margin-bottom: 12px;
}
</style>
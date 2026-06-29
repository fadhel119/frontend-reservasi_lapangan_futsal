<template>
  <div>
    <NavbarUser />
    <div class="container">
      <h1>Profil Saya</h1>

      <!-- ===== HEADER PROFIL ===== -->
      <div class="profile-header card">
        <div class="avatar">{{ inisial }}</div>
        <div class="profile-header-info">
          <h2>{{ profilForm.nama || '-' }}</h2>
          <p>{{ email }}</p>
          <span class="badge badge-disetujui">Member Aktif</span>
        </div>
      </div>

      <!-- ===== STATISTIK SINGKAT ===== -->
      <div class="stat-row">
        <div class="stat-box">
          <span class="stat-icon">📋</span>
          <div>
            <p class="stat-label">Total Reservasi</p>
            <h3>{{ totalReservasi }}</h3>
          </div>
        </div>
        <div class="stat-box">
          <span class="stat-icon">✅</span>
          <div>
            <p class="stat-label">Reservasi Disetujui</p>
            <h3>{{ totalDisetujui }}</h3>
          </div>
        </div>
        <div class="stat-box">
          <span class="stat-icon">🗓️</span>
          <div>
            <p class="stat-label">Member Sejak</p>
            <h3>{{ memberSejak }}</h3>
          </div>
        </div>
      </div>

      <!-- ===== FORM INFORMASI AKUN ===== -->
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

      <!-- ===== FORM UBAH PASSWORD ===== -->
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

      <!-- ===== ZONA AKUN ===== -->
      <div class="card danger-card">
        <h3>Zona Akun</h3>
        <p>Keluar dari akun Anda di perangkat ini.</p>
        <button class="btn btn-danger" @click="handleLogout">Logout</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/store/authStore';
import { useReservasiStore } from '@/store/reservasiStore';
import authService from '@/services/authService';
import NavbarUser from '@/components/common/NavbarUser.vue';

const router = useRouter();
const authStore = useAuthStore();
const reservasiStore = useReservasiStore();

const email = ref('');
const createdAt = ref(null);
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
  createdAt.value = res.data.created_at;

  reservasiStore.fetchRiwayat();
});

// ===== Avatar inisial dari nama =====
const inisial = computed(() => {
  if (!profilForm.value.nama) return '?';
  return profilForm.value.nama.trim().charAt(0).toUpperCase();
});

// ===== Member sejak (format bulan tahun) =====
const memberSejak = computed(() => {
  if (!createdAt.value) return '-';
  const bulanList = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const d = new Date(createdAt.value);
  return `${bulanList[d.getMonth()]} ${d.getFullYear()}`;
});

// ===== Statistik reservasi =====
const totalReservasi = computed(() => reservasiStore.riwayat.length);
const totalDisetujui = computed(
  () => reservasiStore.riwayat.filter((r) => r.status === 'disetujui').length
);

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

const handleLogout = () => {
  authStore.logout();
  router.push('/login');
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

/* ===== Profile header ===== */
.profile-header {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 18px;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  color: white;
  font-size: 26px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.profile-header-info h2 {
  font-size: 17px;
  margin-bottom: 2px;
}

.profile-header-info p {
  font-size: 13px;
  color: var(--gray-400);
  margin-bottom: 8px;
}

/* ===== Statistik ===== */
.stat-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 18px;
}

.stat-box {
  background: white;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.stat-icon {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  background: var(--primary-light);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
}

.stat-label {
  font-size: 11px;
  color: var(--gray-400);
  margin-bottom: 1px;
}

.stat-box h3 {
  font-size: 15px;
  color: var(--gray-800);
}

/* ===== Form cards ===== */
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

/* ===== Zona akun ===== */
.danger-card {
  margin-bottom: 10px;
}

.danger-card h3 {
  font-size: 15px;
  margin-bottom: 6px;
}

.danger-card p {
  font-size: 13px;
  color: var(--gray-400);
  margin-bottom: 14px;
}

@media (max-width: 600px) {
  .stat-row {
    grid-template-columns: 1fr;
  }
}
</style>
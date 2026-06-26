<template>
  <div>
    <NavbarUser />
    <div class="container">
      <div class="welcome card">
        <h1>Selamat datang, {{ authStore.user?.nama }} 👋</h1>
        <p>Pesan lapangan futsal favoritmu dengan mudah dan cepat.</p>
      </div>

      <div class="quick-actions">
        <router-link to="/lapangan" class="action-card">
          <span class="icon">🏟️</span>
          <h3>Cari Lapangan</h3>
          <p>Lihat daftar lapangan yang tersedia</p>
        </router-link>
        <router-link to="/riwayat" class="action-card">
          <span class="icon">📅</span>
          <h3>Riwayat Reservasi</h3>
          <p>Cek status pemesanan Anda</p>
        </router-link>
        <router-link to="/profil" class="action-card">
          <span class="icon">👤</span>
          <h3>Profil Saya</h3>
          <p>Kelola data akun Anda</p>
        </router-link>
      </div>

      <div class="card">
        <h2 class="section-title">Lapangan Populer</h2>
        <LoadingSpinner v-if="lapanganStore.loading" />
        <div v-else class="lapangan-grid">
          <LapanganCard
            v-for="lp in lapanganStore.list.slice(0, 3)"
            :key="lp.id_lapangan"
            :lapangan="lp"
            @click="router.push(`/lapangan/${lp.id_lapangan}`)"
          />
        </div>
        <p v-if="!lapanganStore.loading && lapanganStore.list.length === 0" class="empty-text">
          Belum ada lapangan tersedia saat ini.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/store/authStore';
import { useLapanganStore } from '@/store/lapanganStore';
import NavbarUser from '@/components/common/NavbarUser.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import LapanganCard from '@/components/lapangan/LapanganCard.vue';

const router = useRouter();
const authStore = useAuthStore();
const lapanganStore = useLapanganStore();

onMounted(() => {
  lapanganStore.fetchPublic();
});
</script>

<style scoped>
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 28px 20px;
}

.welcome {
  margin-bottom: 24px;
}

.welcome h1 {
  font-size: 22px;
  margin-bottom: 6px;
}

.welcome p {
  color: var(--gray-600);
  font-size: 14px;
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.action-card {
  background: white;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 22px;
  text-align: center;
  transition: transform 0.2s;
}

.action-card:hover {
  transform: translateY(-4px);
}

.action-card .icon {
  font-size: 28px;
}

.action-card h3 {
  font-size: 15px;
  margin: 10px 0 4px;
}

.action-card p {
  font-size: 12px;
  color: var(--gray-400);
}

.section-title {
  font-size: 16px;
  margin-bottom: 16px;
}

.lapangan-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.empty-text {
  text-align: center;
  color: var(--gray-400);
  padding: 30px;
  font-size: 14px;
}

@media (max-width: 768px) {
  .quick-actions, .lapangan-grid {
    grid-template-columns: 1fr;
  }
}
</style>
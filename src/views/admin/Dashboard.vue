<template>
  <div class="admin-layout">
    <SidebarAdmin :open="sidebarOpen" />
    <div class="admin-main">
      <NavbarAdmin title="Dashboard Admin" @toggle-sidebar="sidebarOpen = !sidebarOpen" />

      <div class="container">
        <LoadingSpinner v-if="loading" />

        <div v-else>
          <div class="stats-grid">
            <div class="stat-card">
              <span class="stat-icon">👥</span>
              <div>
                <p class="stat-label">Total Pelanggan</p>
                <h2>{{ summary.total_pelanggan }}</h2>
              </div>
            </div>
            <div class="stat-card">
              <span class="stat-icon">📅</span>
              <div>
                <p class="stat-label">Total Reservasi</p>
                <h2>{{ summary.total_reservasi }}</h2>
              </div>
            </div>
            <div class="stat-card">
              <span class="stat-icon">🏟️</span>
              <div>
                <p class="stat-label">Total Lapangan</p>
                <h2>{{ summary.total_lapangan }}</h2>
              </div>
            </div>
            <div class="stat-card highlight">
              <span class="stat-icon">💰</span>
              <div>
                <p class="stat-label">Total Pendapatan</p>
                <h2>Rp{{ Number(summary.total_pendapatan).toLocaleString('id-ID') }}</h2>
              </div>
            </div>
          </div>

          <div class="quick-nav card">
            <h3>Menu Cepat</h3>
            <div class="quick-grid">
              <router-link to="/admin/lapangan" class="quick-item">🏟️ Kelola Lapangan</router-link>
              <router-link to="/admin/pelanggan" class="quick-item">👥 Kelola Pelanggan</router-link>
              <router-link to="/admin/reservasi" class="quick-item">📅 Kelola Reservasi</router-link>
              <router-link to="/admin/pembayaran" class="quick-item">💳 Verifikasi Pembayaran</router-link>
              <router-link to="/admin/laporan" class="quick-item">📈 Laporan Transaksi</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import laporanService from '@/services/laporanService';
import SidebarAdmin from '@/components/common/SidebarAdmin.vue';
import NavbarAdmin from '@/components/common/NavbarAdmin.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';

const sidebarOpen = ref(false);
const loading = ref(true);
const summary = ref({
  total_pelanggan: 0,
  total_reservasi: 0,
  total_lapangan: 0,
  total_pendapatan: 0,
});

onMounted(async () => {
  try {
    const res = await laporanService.getDashboard();
    summary.value = res.data;
  } catch (err) {
    console.error('Gagal memuat dashboard:', err.message);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
}

.admin-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
}

.container {
  padding: 28px 24px;
  max-width: 1100px;
  width: 100%;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: white;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 14px;
}

.stat-card.highlight {
  background: var(--primary);
  color: white;
}

.stat-card.highlight .stat-label {
  color: rgba(255, 255, 255, 0.8);
}

.stat-icon {
  font-size: 28px;
}

.stat-label {
  font-size: 12px;
  color: var(--gray-400);
  margin-bottom: 4px;
}

.stat-card h2 {
  font-size: 20px;
}

.quick-nav h3 {
  font-size: 15px;
  margin-bottom: 14px;
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 10px;
}

.quick-item {
  padding: 14px;
  border-radius: var(--radius);
  background: var(--gray-100);
  font-size: 13px;
  font-weight: 600;
  color: var(--gray-800);
  text-align: center;
  transition: background 0.15s;
}

.quick-item:hover {
  background: var(--primary-light);
  color: var(--primary-dark);
}

@media (max-width: 900px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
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

      <!-- ===== RESERVASI MENDATANG ===== -->
      <div class="card section-block" v-if="!reservasiStore.loading">
        <h2 class="section-title">Reservasi Mendatang</h2>

        <div v-if="reservasiMendatang.length > 0" class="upcoming-list">
          <div v-for="r in reservasiMendatang" :key="r.id_reservasi" class="upcoming-item">
            <div class="upcoming-date">
              <span class="upcoming-day">{{ formatTanggalSingkat(r.tanggal).day }}</span>
              <span class="upcoming-month">{{ formatTanggalSingkat(r.tanggal).month }}</span>
            </div>
            <div class="upcoming-info">
              <strong>{{ r.nama_lapangan }}</strong>
              <span>{{ r.jam_mulai }} - {{ r.jam_selesai }}</span>
            </div>
            <span class="badge" :class="`badge-${r.status}`">{{ r.status }}</span>
          </div>
        </div>

        <p v-else class="empty-text-sm">
          Belum ada reservasi mendatang. <router-link to="/lapangan">Pesan sekarang →</router-link>
        </p>
      </div>

      <!-- ===== STATISTIK PRIBADI ===== -->
      <div class="stat-grid">
        <div class="stat-card">
          <span class="stat-icon">📋</span>
          <div>
            <p class="stat-label">Total Reservasi</p>
            <h3>{{ statistik.totalReservasi }}</h3>
          </div>
        </div>
        <div class="stat-card">
          <span class="stat-icon">⏱️</span>
          <div>
            <p class="stat-label">Total Jam Bermain</p>
            <h3>{{ statistik.totalJam }} jam</h3>
          </div>
        </div>
        <div class="stat-card">
          <span class="stat-icon">✅</span>
          <div>
            <p class="stat-label">Reservasi Disetujui</p>
            <h3>{{ statistik.totalDisetujui }}</h3>
          </div>
        </div>
      </div>

      <!-- ===== LAPANGAN POPULER ===== -->
      <div class="card section-block">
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

      <!-- ===== TIPS / INFO ===== -->
      <div class="tips-card">
        <span class="tips-icon">💡</span>
        <div>
          <h3>Tips Bermain Futsal</h3>
          <p>Datang 15 menit sebelum jadwal untuk pemanasan, dan jangan lupa bawa sepatu futsal sendiri ya — biar makin nyaman main!</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/store/authStore';
import { useLapanganStore } from '@/store/lapanganStore';
import { useReservasiStore } from '@/store/reservasiStore';
import NavbarUser from '@/components/common/NavbarUser.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import LapanganCard from '@/components/lapangan/LapanganCard.vue';

const router = useRouter();
const authStore = useAuthStore();
const lapanganStore = useLapanganStore();
const reservasiStore = useReservasiStore();

onMounted(() => {
  lapanganStore.fetchPublic();
  reservasiStore.fetchRiwayat();
});

// ===== Reservasi mendatang (status menunggu/disetujui, tanggal >= hari ini) =====
const reservasiMendatang = computed(() => {
  const today = new Date().toISOString().split('T')[0];
  return reservasiStore.riwayat
    .filter((r) => r.tanggal >= today && (r.status === 'menunggu' || r.status === 'disetujui'))
    .sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal))
    .slice(0, 3);
});

const formatTanggalSingkat = (tanggal) => {
  const bulanList = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const d = new Date(tanggal);
  return { day: d.getDate(), month: bulanList[d.getMonth()] };
};

// ===== Statistik pribadi =====
const statistik = computed(() => {
  const riwayat = reservasiStore.riwayat;
  const totalReservasi = riwayat.length;
  const totalDisetujui = riwayat.filter((r) => r.status === 'disetujui').length;

  const totalJam = riwayat.reduce((sum, r) => {
    const [h1] = r.jam_mulai.split(':').map(Number);
    const [h2] = r.jam_selesai.split(':').map(Number);
    return sum + (h2 - h1);
  }, 0);

  return { totalReservasi, totalDisetujui, totalJam };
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

.section-block {
  margin-bottom: 24px;
}

.section-title {
  font-size: 16px;
  margin-bottom: 16px;
}

/* ===== Reservasi mendatang ===== */
.upcoming-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.upcoming-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 14px;
  background: var(--gray-100);
  border-radius: var(--radius);
}

.upcoming-date {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: white;
  border-radius: 8px;
  padding: 6px 12px;
  box-shadow: var(--shadow);
  flex-shrink: 0;
}

.upcoming-day {
  font-size: 18px;
  font-weight: 700;
  color: var(--primary-dark);
  line-height: 1;
}

.upcoming-month {
  font-size: 11px;
  color: var(--gray-400);
  text-transform: uppercase;
}

.upcoming-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  font-size: 14px;
}

.upcoming-info strong {
  color: var(--gray-800);
}

.upcoming-info span {
  font-size: 12px;
  color: var(--gray-400);
}

.empty-text-sm {
  font-size: 13px;
  color: var(--gray-400);
  text-align: center;
  padding: 16px 0;
}

.empty-text-sm a {
  color: var(--primary-dark);
  font-weight: 600;
}

/* ===== Statistik pribadi ===== */
.stat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: white;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 18px;
  display: flex;
  align-items: center;
  gap: 14px;
}

.stat-icon {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: var(--primary-light);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.stat-label {
  font-size: 12px;
  color: var(--gray-400);
  margin-bottom: 2px;
}

.stat-card h3 {
  font-size: 18px;
  color: var(--gray-800);
}

/* ===== Lapangan grid ===== */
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

/* ===== Tips card ===== */
.tips-card {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  background: linear-gradient(135deg, #fef9c3 0%, #fef3c7 100%);
  border-radius: var(--radius);
  padding: 20px 22px;
  margin-bottom: 10px;
}

.tips-icon {
  font-size: 26px;
  flex-shrink: 0;
}

.tips-card h3 {
  font-size: 14px;
  color: #92400e;
  margin-bottom: 4px;
}

.tips-card p {
  font-size: 13px;
  color: #78350f;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .quick-actions, .lapangan-grid, .stat-grid {
    grid-template-columns: 1fr;
  }
}
</style>
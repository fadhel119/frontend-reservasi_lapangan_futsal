<template>
  <aside class="sidebar" :class="{ open }">
    <div class="sidebar-brand">⚽ Admin Panel</div>
    <nav class="sidebar-links">
      <router-link to="/admin/dashboard">📊 Dashboard</router-link>
      <router-link to="/admin/lapangan">🏟️ Kelola Lapangan</router-link>
      <router-link to="/admin/pelanggan">👥 Kelola Pelanggan</router-link>
      <router-link to="/admin/reservasi">📅 Kelola Reservasi</router-link>
      <router-link to="/admin/pembayaran">💳 Verifikasi Pembayaran</router-link>
      <router-link to="/admin/laporan">📈 Laporan Transaksi</router-link>
    </nav>
  </aside>
</template>

<script setup>
defineProps({ open: { type: Boolean, default: false } });
</script>

<style scoped>
.sidebar {
  width: 240px;
  background: white;
  height: 100vh;
  box-shadow: var(--shadow);
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
}

.sidebar-brand {
  padding: 22px 20px;
  font-weight: 700;
  font-size: 17px;
  color: var(--primary-dark);
  border-bottom: 1px solid var(--gray-200);
}

.sidebar-links {
  display: flex;
  flex-direction: column;
  padding: 12px;
  gap: 4px;
}

.sidebar-links a {
  padding: 11px 14px;
  border-radius: var(--radius);
  font-size: 14px;
  font-weight: 500;
  color: var(--gray-600);
}

.sidebar-links a:hover {
  background: var(--gray-100);
}

.sidebar-links a.router-link-active {
  background: var(--primary-light);
  color: var(--primary-dark);
  font-weight: 700;
}

@media (max-width: 900px) {
  .sidebar {
    position: fixed;
    left: -260px;
    z-index: 100;
    transition: left 0.25s ease;
  }
  .sidebar.open {
    left: 0;
  }
}
</style>
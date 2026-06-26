<template>
  <div class="admin-layout">
    <SidebarAdmin :open="sidebarOpen" />
    <div class="admin-main">
      <NavbarAdmin title="Kelola Reservasi" @toggle-sidebar="sidebarOpen = !sidebarOpen" />

      <div class="container">
        <div class="toolbar">
          <h2>Semua Reservasi</h2>
          <div class="filter-group">
            <input type="date" v-model="filterTanggal" @change="fetchData" />
            <select v-model="filterStatus" @change="fetchData">
              <option value="">Semua Status</option>
              <option value="menunggu">Menunggu</option>
              <option value="disetujui">Disetujui</option>
              <option value="ditolak">Ditolak</option>
              <option value="dibatalkan">Dibatalkan</option>
            </select>
            <button class="btn btn-outline btn-sm" @click="resetFilter">Reset</button>
          </div>
        </div>

        <LoadingSpinner v-if="reservasiStore.loading" />

        <div v-else class="table-wrap card">
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Pelanggan</th>
                <th>No. HP</th>
                <th>Lapangan</th>
                <th>Tanggal</th>
                <th>Jam</th>
                <th>Total</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(r, idx) in reservasiStore.allReservasi" :key="r.id_reservasi">
                <td>{{ idx + 1 }}</td>
                <td>{{ r.nama_pelanggan }}</td>
                <td>{{ r.no_hp }}</td>
                <td>{{ r.nama_lapangan }}</td>
                <td>{{ r.tanggal }}</td>
                <td>{{ r.jam_mulai }} - {{ r.jam_selesai }}</td>
                <td>Rp{{ Number(r.total_bayar).toLocaleString('id-ID') }}</td>
                <td>
                  <span class="badge" :class="`badge-${r.status}`">{{ r.status }}</span>
                </td>
                <td>
                  <select
                    class="status-select"
                    :value="r.status"
                    @change="handleStatusChange(r.id_reservasi, $event.target.value)"
                  >
                    <option value="menunggu">Menunggu</option>
                    <option value="disetujui">Disetujui</option>
                    <option value="ditolak">Ditolak</option>
                    <option value="dibatalkan">Dibatalkan</option>
                  </select>
                </td>
              </tr>
              <tr v-if="reservasiStore.allReservasi.length === 0">
                <td colspan="9" class="empty-text">Tidak ada reservasi ditemukan.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useReservasiStore } from '@/store/reservasiStore';
import SidebarAdmin from '@/components/common/SidebarAdmin.vue';
import NavbarAdmin from '@/components/common/NavbarAdmin.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';

const sidebarOpen = ref(false);
const reservasiStore = useReservasiStore();
const filterTanggal = ref('');
const filterStatus = ref('');

const fetchData = () => {
  reservasiStore.fetchAllAdmin({
    tanggal: filterTanggal.value || undefined,
    status: filterStatus.value || undefined,
  });
};

const resetFilter = () => {
  filterTanggal.value = '';
  filterStatus.value = '';
  fetchData();
};

const handleStatusChange = async (id, status) => {
  if (!confirm(`Ubah status reservasi menjadi "${status}"?`)) return;
  try {
    await reservasiStore.updateStatus(id, status);
    fetchData();
  } catch (err) {
    alert(err.response?.data?.message || 'Gagal mengubah status');
  }
};

onMounted(fetchData);
</script>

<style scoped>
.admin-layout { display: flex; min-height: 100vh; }
.admin-main { flex: 1; display: flex; flex-direction: column; overflow: auto; }
.container { padding: 28px 24px; }

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
  gap: 14px;
  flex-wrap: wrap;
}

.toolbar h2 { font-size: 18px; }

.filter-group {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.filter-group input,
.filter-group select {
  padding: 9px 12px;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius);
  font-size: 13px;
  outline: none;
}

.filter-group input:focus,
.filter-group select:focus { border-color: var(--primary); }

.table-wrap { overflow-x: auto; padding: 0; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
thead tr { background: var(--gray-100); }
th, td { padding: 11px 13px; text-align: left; border-bottom: 1px solid var(--gray-200); }

.status-select {
  padding: 6px 10px;
  border: 1px solid var(--gray-200);
  border-radius: 8px;
  font-size: 12px;
  outline: none;
  cursor: pointer;
}

.btn-sm { padding: 6px 12px; font-size: 12px; }
.empty-text { text-align: center; color: var(--gray-400); padding: 30px; }
</style>
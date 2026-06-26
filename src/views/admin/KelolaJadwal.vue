<template>
  <div class="admin-layout">
    <SidebarAdmin :open="sidebarOpen" />
    <div class="admin-main">
      <NavbarAdmin title="Kelola Jadwal" @toggle-sidebar="sidebarOpen = !sidebarOpen" />

      <div class="container">
        <div class="filter-card card">
          <h3>Lihat Jadwal Lapangan</h3>
          <div class="filter-row">
            <div class="input-group">
              <label>Pilih Lapangan</label>
              <select v-model="selectedLapangan" @change="fetchJadwal">
                <option value="">-- Pilih Lapangan --</option>
                <option
                  v-for="lp in lapanganList"
                  :key="lp.id_lapangan"
                  :value="lp.id_lapangan"
                >
                  {{ lp.nama_lapangan }}
                </option>
              </select>
            </div>
            <div class="input-group">
              <label>Pilih Tanggal</label>
              <input type="date" v-model="selectedTanggal" @change="fetchJadwal" />
            </div>
          </div>
        </div>

        <LoadingSpinner v-if="loading" />

        <div v-else-if="selectedLapangan && selectedTanggal" class="card jadwal-card">
          <div class="jadwal-header">
            <h3>Jadwal: {{ namaLapanganSelected }} — {{ selectedTanggal }}</h3>
            <div class="legend">
              <span class="dot dot-available"></span> Tersedia
              <span class="dot dot-menunggu"></span> Menunggu
              <span class="dot dot-disetujui"></span> Disetujui
            </div>
          </div>

          <div class="slot-grid">
            <div
              v-for="slot in jamSlots"
              :key="slot"
              class="slot-item"
              :class="getSlotClass(slot)"
            >
              <span class="slot-time">{{ slot }}</span>
              <span class="slot-status">{{ getSlotLabel(slot) }}</span>
            </div>
          </div>

          <div v-if="jadwalList.length === 0" class="empty-text">
            Tidak ada reservasi pada tanggal ini. Semua slot tersedia.
          </div>
        </div>

        <div v-else class="card empty-text">
          Pilih lapangan dan tanggal untuk melihat jadwal.
        </div>

        <!-- Tabel detail reservasi di tanggal terpilih -->
        <div v-if="jadwalList.length > 0" class="card table-wrap">
          <h3 class="table-title">Detail Reservasi</h3>
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Jam Mulai</th>
                <th>Jam Selesai</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(j, idx) in jadwalList" :key="j.id_reservasi">
                <td>{{ idx + 1 }}</td>
                <td>{{ j.jam_mulai }}</td>
                <td>{{ j.jam_selesai }}</td>
                <td>
                  <span class="badge" :class="`badge-${j.status}`">{{ j.status }}</span>
                </td>
                <td>
                  <button
                    v-if="j.status === 'menunggu' || j.status === 'disetujui'"
                    class="btn btn-danger btn-sm"
                    @click="handleBatalkan(j.id_reservasi)"
                  >
                    Batalkan
                  </button>
                  <span v-else class="text-muted">—</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import api from '@/services/api';
import reservasiService from '@/services/reservasiService';
import SidebarAdmin from '@/components/common/SidebarAdmin.vue';
import NavbarAdmin from '@/components/common/NavbarAdmin.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';

const sidebarOpen = ref(false);
const loading = ref(false);

const lapanganList = ref([]);
const selectedLapangan = ref('');
const selectedTanggal = ref(new Date().toISOString().split('T')[0]);
const jadwalList = ref([]);

// Generate slot jam 08:00 - 22:00
const jamSlots = computed(() => {
  const slots = [];
  for (let h = 8; h < 22; h++) {
    slots.push(`${String(h).padStart(2, '0')}:00`);
  }
  return slots;
});

const namaLapanganSelected = computed(() => {
  const lp = lapanganList.value.find(
    (l) => l.id_lapangan === Number(selectedLapangan.value)
  );
  return lp ? lp.nama_lapangan : '';
});

onMounted(async () => {
  try {
    const res = await api.get('/lapangan/admin/all');
    lapanganList.value = res.data;
  } catch (err) {
    console.error('Gagal memuat lapangan:', err.message);
  }
});

const fetchJadwal = async () => {
  if (!selectedLapangan.value || !selectedTanggal.value) return;
  loading.value = true;
  try {
    const res = await reservasiService.getJadwal(
      selectedLapangan.value,
      selectedTanggal.value
    );
    jadwalList.value = res.data;
  } catch (err) {
    console.error('Gagal memuat jadwal:', err.message);
    jadwalList.value = [];
  } finally {
    loading.value = false;
  }
};

// Cek apakah slot jam tertentu terisi, dan ambil statusnya
const getReservasiAtSlot = (slot) => {
  return jadwalList.value.find(
    (j) => slot >= j.jam_mulai && slot < j.jam_selesai
  );
};

const getSlotClass = (slot) => {
  const r = getReservasiAtSlot(slot);
  if (!r) return 'slot-available';
  if (r.status === 'disetujui') return 'slot-disetujui';
  if (r.status === 'menunggu') return 'slot-menunggu';
  return 'slot-available';
};

const getSlotLabel = (slot) => {
  const r = getReservasiAtSlot(slot);
  if (!r) return 'Tersedia';
  if (r.status === 'disetujui') return 'Disetujui';
  if (r.status === 'menunggu') return 'Menunggu';
  return 'Tersedia';
};

const handleBatalkan = async (id_reservasi) => {
  if (!confirm('Yakin ingin membatalkan reservasi ini?')) return;
  try {
    await reservasiService.updateStatus(id_reservasi, 'dibatalkan');
    await fetchJadwal();
  } catch (err) {
    alert(err.response?.data?.message || 'Gagal membatalkan reservasi');
  }
};
</script>

<style scoped>
.admin-layout { display: flex; min-height: 100vh; }
.admin-main { flex: 1; display: flex; flex-direction: column; overflow: auto; }

.container {
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.filter-card h3 {
  font-size: 15px;
  margin-bottom: 14px;
}

.filter-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  align-items: flex-end;
}

.filter-row .input-group {
  margin-bottom: 0;
  min-width: 220px;
}

/* Jadwal card */
.jadwal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 18px;
}

.jadwal-header h3 {
  font-size: 15px;
}

.legend {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--gray-600);
}

.dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  display: inline-block;
  margin-left: 10px;
}

.dot-available  { background: white; border: 1px solid var(--gray-200); }
.dot-menunggu   { background: #fef3c7; border: 1px solid #f59e0b; }
.dot-disetujui  { background: var(--primary-light); border: 1px solid var(--primary); }

/* Slot grid */
.slot-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
  gap: 10px;
}

.slot-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 12px 8px;
  border-radius: var(--radius);
  border: 1px solid var(--gray-200);
  background: white;
  gap: 4px;
}

.slot-time {
  font-size: 14px;
  font-weight: 700;
  color: var(--gray-800);
}

.slot-status {
  font-size: 10px;
  font-weight: 600;
  color: var(--gray-400);
}

.slot-available {
  background: white;
  border-color: var(--gray-200);
}

.slot-available .slot-status {
  color: var(--primary);
}

.slot-menunggu {
  background: #fef3c7;
  border-color: #f59e0b;
}

.slot-menunggu .slot-time,
.slot-menunggu .slot-status {
  color: #92400e;
}

.slot-disetujui {
  background: var(--primary-light);
  border-color: var(--primary);
}

.slot-disetujui .slot-time,
.slot-disetujui .slot-status {
  color: var(--primary-dark);
}

/* Tabel detail */
.table-wrap { overflow-x: auto; }
.table-title { font-size: 15px; margin-bottom: 14px; }

table { width: 100%; border-collapse: collapse; font-size: 14px; }
thead tr { background: var(--gray-100); }
th, td { padding: 11px 14px; text-align: left; border-bottom: 1px solid var(--gray-200); }

.btn-sm { padding: 6px 12px; font-size: 12px; }
.text-muted { font-size: 13px; color: var(--gray-400); }
.empty-text { text-align: center; color: var(--gray-400); padding: 36px; font-size: 14px; }
</style>
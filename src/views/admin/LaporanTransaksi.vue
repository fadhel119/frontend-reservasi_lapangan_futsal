<template>
  <div class="admin-layout">
    <SidebarAdmin :open="sidebarOpen" />
    <div class="admin-main">
      <NavbarAdmin title="Laporan Transaksi" @toggle-sidebar="sidebarOpen = !sidebarOpen" />

      <div class="container">
        <div class="filter-card card">
          <h3>Filter Periode</h3>
          <div class="filter-row">
            <div class="input-group">
              <label>Tanggal Mulai</label>
              <input type="date" v-model="startDate" />
            </div>
            <div class="input-group">
              <label>Tanggal Selesai</label>
              <input type="date" v-model="endDate" />
            </div>
            <div class="filter-actions">
              <button class="btn btn-primary" :disabled="loading" @click="fetchLaporan">
                {{ loading ? 'Memuat...' : 'Tampilkan' }}
              </button>
              <button class="btn btn-outline" :disabled="!data.length" @click="handleExportPDF">
                📄 Export PDF
              </button>
              <button class="btn btn-outline" :disabled="!data.length" @click="handleExportExcel">
                📊 Export Excel
              </button>
            </div>
          </div>
        </div>

        <LoadingSpinner v-if="loading" />

        <div v-else-if="data.length" class="card table-wrap">
          <div class="summary-row">
            <span>Total Transaksi: <strong>{{ data.length }}</strong></span>
            <span>Total Pendapatan: <strong class="green">Rp{{ totalPendapatan.toLocaleString('id-ID') }}</strong></span>
          </div>

          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Tanggal</th>
                <th>Lapangan</th>
                <th>Pelanggan</th>
                <th>Jam</th>
                <th>Total Bayar</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(r, idx) in data" :key="r.id_reservasi">
                <td>{{ idx + 1 }}</td>
                <td>{{ r.tanggal }}</td>
                <td>{{ r.nama_lapangan }}</td>
                <td>{{ r.nama_pelanggan }}</td>
                <td>{{ r.jam_mulai }} - {{ r.jam_selesai }}</td>
                <td>Rp{{ Number(r.total_bayar).toLocaleString('id-ID') }}</td>
                <td>
                  <span class="badge" :class="`badge-${r.status}`">{{ r.status }}</span>
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td colspan="5" class="total-label">Total Pendapatan</td>
                <td colspan="2" class="total-value">Rp{{ totalPendapatan.toLocaleString('id-ID') }}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div v-else-if="searched" class="card empty-text">
          Tidak ada transaksi pada periode yang dipilih.
        </div>

        <div v-else class="card empty-text">
          Pilih periode dan klik "Tampilkan" untuk melihat laporan.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import laporanService from '@/services/laporanService';
import SidebarAdmin from '@/components/common/SidebarAdmin.vue';
import NavbarAdmin from '@/components/common/NavbarAdmin.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';

const sidebarOpen = ref(false);
const loading = ref(false);
const searched = ref(false);
const data = ref([]);

const today = new Date().toISOString().split('T')[0];
const firstOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  .toISOString().split('T')[0];

const startDate = ref(firstOfMonth);
const endDate = ref(today);

const totalPendapatan = computed(() =>
  data.value.reduce((sum, r) => sum + Number(r.total_bayar), 0)
);

const fetchLaporan = async () => {
  if (!startDate.value || !endDate.value) return;
  loading.value = true;
  searched.value = false;
  try {
    const res = await laporanService.getTransaksi(startDate.value, endDate.value);
    data.value = res.data;
    searched.value = true;
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

const downloadBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

const handleExportPDF = async () => {
  try {
    const res = await laporanService.exportPDF(startDate.value, endDate.value);
    downloadBlob(res.data, `laporan_${startDate.value}_${endDate.value}.pdf`);
  } catch (err) {
    alert('Gagal mengexport PDF');
  }
};

const handleExportExcel = async () => {
  try {
    const res = await laporanService.exportExcel(startDate.value, endDate.value);
    downloadBlob(res.data, `laporan_${startDate.value}_${endDate.value}.xlsx`);
  } catch (err) {
    alert('Gagal mengexport Excel');
  }
};
</script>

<style scoped>
.admin-layout { display: flex; min-height: 100vh; }
.admin-main { flex: 1; display: flex; flex-direction: column; overflow: auto; }
.container { padding: 28px 24px; display: flex; flex-direction: column; gap: 18px; }

.filter-card h3 { font-size: 15px; margin-bottom: 14px; }

.filter-row {
  display: flex;
  align-items: flex-end;
  gap: 14px;
  flex-wrap: wrap;
}

.filter-row .input-group {
  margin-bottom: 0;
  min-width: 160px;
}

.filter-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  padding-bottom: 2px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 14px 16px;
  background: var(--gray-100);
  border-radius: var(--radius);
  font-size: 14px;
  margin-bottom: 14px;
}

.summary-row strong { color: var(--gray-800); }
.green { color: var(--primary-dark) !important; }

.table-wrap { padding: 16px; overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
thead tr { background: var(--gray-100); }
th, td { padding: 11px 13px; text-align: left; border-bottom: 1px solid var(--gray-200); }

tfoot tr { background: var(--primary-light); }
.total-label { font-weight: 700; font-size: 14px; color: var(--gray-800); }
.total-value { font-weight: 700; font-size: 14px; color: var(--primary-dark); }

.empty-text { text-align: center; color: var(--gray-400); padding: 40px; font-size: 14px; }
</style>
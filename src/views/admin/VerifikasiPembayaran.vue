<template>
  <div class="admin-layout">
    <SidebarAdmin :open="sidebarOpen" />
    <div class="admin-main">
      <NavbarAdmin title="Verifikasi Pembayaran" @toggle-sidebar="sidebarOpen = !sidebarOpen" />

      <div class="container">
        <div class="toolbar">
          <h2>Pembayaran Menunggu Verifikasi</h2>
          <button class="btn btn-outline btn-sm" @click="fetchData">↺ Refresh</button>
        </div>

        <LoadingSpinner v-if="loading" />

        <div v-else>
          <div v-if="list.length === 0" class="card empty-text">
            Tidak ada pembayaran yang menunggu verifikasi.
          </div>

          <div v-else class="payment-grid">
            <div v-for="p in list" :key="p.id_pembayaran" class="card payment-card">
              <div class="payment-header">
                <div>
                  <h3>{{ p.nama_pelanggan }}</h3>
                  <p class="sub">{{ p.nama_lapangan }} • {{ p.tanggal }}</p>
                  <p class="sub">{{ p.jam_mulai }} - {{ p.jam_selesai }}</p>
                </div>
                <div class="amount">
                  <span>Total</span>
                  <strong>Rp{{ Number(p.total_bayar).toLocaleString('id-ID') }}</strong>
                </div>
              </div>

              <div class="bukti-wrap">
                <p class="bukti-label">Bukti Transfer:</p>
                <img
                  :src="getBuktiUrl(p.bukti_bayar)"
                  alt="Bukti Transfer"
                  class="bukti-img"
                  @click="openPreview(p.bukti_bayar)"
                />
              </div>

              <div class="payment-meta">
                <small>Diupload: {{ formatDate(p.tanggal_bayar) }}</small>
                <span class="badge badge-menunggu">{{ p.status_verifikasi }}</span>
              </div>

              <div class="payment-actions">
                <button
                  class="btn btn-primary"
                  :disabled="processingId === p.id_pembayaran"
                  @click="handleTerima(p.id_pembayaran)"
                >
                  ✅ Terima
                </button>
                <button
                  class="btn btn-danger"
                  :disabled="processingId === p.id_pembayaran"
                  @click="handleTolak(p.id_pembayaran)"
                >
                  ❌ Tolak
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Preview bukti -->
    <div v-if="previewUrl" class="modal-overlay" @click="previewUrl = null">
      <img :src="previewUrl" class="preview-img" @click.stop />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import pembayaranService from '@/services/pembayaranService';
import SidebarAdmin from '@/components/common/SidebarAdmin.vue';
import NavbarAdmin from '@/components/common/NavbarAdmin.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';

const sidebarOpen = ref(false);
const loading = ref(false);
const list = ref([]);
const processingId = ref(null);
const previewUrl = ref(null);

const fetchData = async () => {
  loading.value = true;
  try {
    const res = await pembayaranService.getPending();
    list.value = res.data;
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

const getBuktiUrl = (filename) => {
  if (!filename) return 'https://placehold.co/200x120?text=Tidak+Ada+Bukti';
  return `${import.meta.env.VITE_UPLOAD_BASE_URL}/pembayaran/${filename}`;
};

const openPreview = (filename) => {
  previewUrl.value = getBuktiUrl(filename);
};

const handleTerima = async (id) => {
  if (!confirm('Terima pembayaran ini? Reservasi akan disetujui.')) return;
  processingId.value = id;
  try {
    await pembayaranService.terima(id);
    await fetchData();
  } catch (err) {
    alert(err.response?.data?.message || 'Gagal memverifikasi pembayaran');
  } finally {
    processingId.value = null;
  }
};

const handleTolak = async (id) => {
  if (!confirm('Tolak pembayaran ini? Reservasi akan ditolak.')) return;
  processingId.value = id;
  try {
    await pembayaranService.tolak(id);
    await fetchData();
  } catch (err) {
    alert(err.response?.data?.message || 'Gagal menolak pembayaran');
  } finally {
    processingId.value = null;
  }
};

const formatDate = (val) => {
  if (!val) return '-';
  return new Date(val).toLocaleString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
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
}

.toolbar h2 { font-size: 18px; }

.payment-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 16px;
}

.payment-card { display: flex; flex-direction: column; gap: 14px; }

.payment-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.payment-header h3 { font-size: 15px; margin-bottom: 4px; }

.sub { font-size: 12px; color: var(--gray-400); }

.amount {
  text-align: right;
  display: flex;
  flex-direction: column;
}

.amount span { font-size: 11px; color: var(--gray-400); }
.amount strong { font-size: 15px; color: var(--primary-dark); }

.bukti-label { font-size: 12px; color: var(--gray-600); margin-bottom: 6px; }

.bukti-img {
  width: 100%;
  max-height: 160px;
  object-fit: contain;
  border-radius: 8px;
  border: 1px solid var(--gray-200);
  cursor: pointer;
  background: var(--gray-100);
}

.payment-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: var(--gray-400);
}

.payment-actions {
  display: flex;
  gap: 10px;
}

.payment-actions .btn {
  flex: 1;
  font-size: 13px;
}

.btn-sm { padding: 6px 12px; font-size: 12px; }
.empty-text { text-align: center; color: var(--gray-400); padding: 40px; }

/* Preview modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 20px;
}

.preview-img {
  max-width: 90vw;
  max-height: 90vh;
  border-radius: 10px;
  object-fit: contain;
}
</style>
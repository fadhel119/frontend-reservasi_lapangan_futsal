<template>
  <div>
    <NavbarUser />
    <div class="container">
      <h1>Upload Bukti Pembayaran</h1>

      <LoadingSpinner v-if="reservasiStore.loading && !reservasi" />

      <div v-else-if="reservasi" class="card form-card">
        <div class="ringkasan">
          <div class="row">
            <span>Lapangan</span>
            <strong>{{ reservasi.nama_lapangan }}</strong>
          </div>
          <div class="row">
            <span>Tanggal</span>
            <strong>{{ reservasi.tanggal }}</strong>
          </div>
          <div class="row">
            <span>Jam</span>
            <strong>{{ reservasi.jam_mulai }} - {{ reservasi.jam_selesai }}</strong>
          </div>
          <div class="row total">
            <span>Total Bayar</span>
            <strong>Rp{{ Number(reservasi.total_bayar).toLocaleString('id-ID') }}</strong>
          </div>
          <div class="row">
            <span>Status</span>
            <span class="badge" :class="`badge-${reservasi.status}`">{{ reservasi.status }}</span>
          </div>
        </div>

        <hr />

        <form @submit.prevent="handleUpload">
          <div class="input-group">
            <label>Upload Bukti Transfer (jpg/png/webp, max 5MB)</label>
            <input type="file" accept="image/jpeg,image/png,image/webp" @change="onFileChange" required />
          </div>

          <p v-if="error" class="error-text">{{ error }}</p>
          <p v-if="success" class="success-text">{{ success }}</p>

          <button type="submit" class="btn btn-primary w-full" :disabled="uploading">
            {{ uploading ? 'Mengupload...' : 'Upload Bukti Pembayaran' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useReservasiStore } from '@/store/reservasiStore';
import pembayaranService from '@/services/pembayaranService';
import NavbarUser from '@/components/common/NavbarUser.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';

const route = useRoute();
const reservasiStore = useReservasiStore();

const file = ref(null);
const error = ref('');
const success = ref('');
const uploading = ref(false);

const reservasi = computed(() => reservasiStore.detail);

onMounted(() => {
  reservasiStore.fetchDetail(route.params.id);
});

const onFileChange = (e) => {
  file.value = e.target.files[0];
};

const handleUpload = async () => {
  if (!file.value) return;
  error.value = '';
  success.value = '';
  uploading.value = true;

  try {
    const formData = new FormData();
    formData.append('id_reservasi', route.params.id);
    formData.append('bukti_bayar', file.value);

    await pembayaranService.upload(formData);
    success.value = 'Bukti pembayaran berhasil diupload, menunggu verifikasi admin.';
    await reservasiStore.fetchDetail(route.params.id);
  } catch (err) {
    error.value = err.response?.data?.message || 'Gagal mengupload bukti pembayaran';
  } finally {
    uploading.value = false;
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

.ringkasan {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 6px;
}

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: var(--gray-600);
  padding-bottom: 8px;
  border-bottom: 1px solid var(--gray-100);
}

.row.total {
  border-bottom: none;
  font-size: 16px;
}

.row strong {
  color: var(--gray-800);
}

.row.total strong {
  color: var(--primary-dark);
}

hr {
  border: none;
  border-top: 1px solid var(--gray-200);
  margin: 18px 0;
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

.w-full { width: 100%; }
</style>
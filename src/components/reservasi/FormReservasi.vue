<template>
  <form class="form-reservasi card" @submit.prevent="handleSubmit">
    <h3>Ringkasan Pemesanan</h3>

    <div class="ringkasan">
      <div class="row">
        <span>Lapangan</span>
        <strong>{{ lapangan?.nama_lapangan }}</strong>
      </div>
      <div class="row">
        <span>Tanggal</span>
        <strong>{{ tanggal || '-' }}</strong>
      </div>
      <div class="row">
        <span>Jam</span>
        <strong>{{ slot ? `${slot.jam_mulai} - ${slot.jam_selesai}` : '-' }}</strong>
      </div>
      <div class="row total">
        <span>Total Bayar</span>
        <strong>Rp{{ totalBayar.toLocaleString('id-ID') }}</strong>
      </div>
    </div>

    <p v-if="error" class="error-text">{{ error }}</p>

    <button type="submit" class="btn btn-primary w-full" :disabled="!slot || !tanggal || submitting">
      {{ submitting ? 'Memproses...' : 'Buat Reservasi' }}
    </button>
  </form>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  lapangan: { type: Object, default: null },
  tanggal: { type: String, default: '' },
  slot: { type: Object, default: null },
  error: { type: String, default: '' },
  submitting: { type: Boolean, default: false },
});

const emit = defineEmits(['submit']);

const totalBayar = computed(() => {
  if (!props.slot || !props.lapangan) return 0;
  const [h1] = props.slot.jam_mulai.split(':').map(Number);
  const [h2] = props.slot.jam_selesai.split(':').map(Number);
  const durasi = h2 - h1;
  return durasi * Number(props.lapangan.harga_per_jam);
});

const handleSubmit = () => emit('submit');
</script>

<style scoped>
.form-reservasi h3 {
  margin-bottom: 16px;
  font-size: 16px;
}

.ringkasan {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 18px;
}

.row {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: var(--gray-600);
  padding-bottom: 8px;
  border-bottom: 1px solid var(--gray-100);
}

.row.total {
  border-bottom: none;
  font-size: 16px;
  color: var(--gray-800);
  padding-top: 4px;
}

.row strong {
  color: var(--gray-800);
}

.row.total strong {
  color: var(--primary-dark);
}

.error-text {
  color: var(--danger);
  font-size: 13px;
  margin-bottom: 12px;
}

.w-full {
  width: 100%;
}
</style>
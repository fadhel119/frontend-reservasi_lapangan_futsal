<template>
  <div class="lapangan-card" @click="$emit('click')">
    <img :src="fotoUrl" :alt="lapangan.nama_lapangan" class="lapangan-img" />
    <div class="lapangan-body">
      <h3>{{ lapangan.nama_lapangan }}</h3>
      <p class="jenis">{{ lapangan.jenis_lapangan || 'Lapangan Futsal' }}</p>
      <p class="harga">Rp{{ formatHarga(lapangan.harga_per_jam) }} <span>/jam</span></p>
      <span v-if="lapangan.status" class="badge" :class="lapangan.status === 'aktif' ? 'badge-disetujui' : 'badge-dibatalkan'">
        {{ lapangan.status }}
      </span>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  lapangan: { type: Object, required: true },
});
defineEmits(['click']);

const fotoUrl = props.lapangan.foto
  ? `${import.meta.env.VITE_UPLOAD_BASE_URL}/lapangan/${props.lapangan.foto}`
  : 'https://placehold.co/400x250?text=Lapangan+Futsal';

const formatHarga = (val) => Number(val).toLocaleString('id-ID');
</script>

<style scoped>
.lapangan-card {
  background: white;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s;
}

.lapangan-card:hover {
  transform: translateY(-4px);
}

.lapangan-img {
  width: 100%;
  height: 160px;
  object-fit: cover;
}

.lapangan-body {
  padding: 14px 16px;
  position: relative;
}

.lapangan-body h3 {
  font-size: 16px;
  margin-bottom: 4px;
}

.jenis {
  font-size: 13px;
  color: var(--gray-400);
  margin-bottom: 8px;
}

.harga {
  font-weight: 700;
  color: var(--primary-dark);
  font-size: 15px;
}

.harga span {
  font-weight: 400;
  font-size: 12px;
  color: var(--gray-400);
}

.badge {
  position: absolute;
  top: -120px;
  right: 10px;
}
</style>
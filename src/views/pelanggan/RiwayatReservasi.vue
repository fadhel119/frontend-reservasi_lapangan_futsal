<template>
  <div>
    <NavbarUser />
    <div class="container">
      <h1>Riwayat Reservasi</h1>

      <LoadingSpinner v-if="reservasiStore.loading" />

      <div v-else class="riwayat-list">
        <div v-for="r in reservasiStore.riwayat" :key="r.id_reservasi" class="card riwayat-item">
          <img :src="getFoto(r.foto)" class="thumb" />
          <div class="info">
            <h3>{{ r.nama_lapangan }}</h3>
            <p>{{ r.tanggal }} • {{ r.jam_mulai }} - {{ r.jam_selesai }}</p>
            <p class="total">Rp{{ Number(r.total_bayar).toLocaleString('id-ID') }}</p>
          </div>
          <div class="actions">
            <span class="badge" :class="`badge-${r.status}`">{{ r.status }}</span>
            <router-link
              v-if="r.status === 'menunggu'"
              :to="`/reservasi/${r.id_reservasi}/bayar`"
              class="btn btn-outline btn-sm"
            >
              Bayar
            </router-link>
            <button
              v-if="r.status === 'menunggu'"
              class="btn btn-danger btn-sm"
              @click="handleCancel(r.id_reservasi)"
            >
              Batalkan
            </button>
          </div>
        </div>

        <p v-if="reservasiStore.riwayat.length === 0" class="empty-text">
          Belum ada riwayat reservasi.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useReservasiStore } from '@/store/reservasiStore';
import NavbarUser from '@/components/common/NavbarUser.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';

const reservasiStore = useReservasiStore();

onMounted(() => {
  reservasiStore.fetchRiwayat();
});

const getFoto = (foto) => {
  if (!foto) return 'https://placehold.co/100x100?text=⚽';
  return `${import.meta.env.VITE_UPLOAD_BASE_URL}/lapangan/${foto}`;
};

const handleCancel = async (id) => {
  if (!confirm('Yakin ingin membatalkan reservasi ini?')) return;
  await reservasiStore.cancelReservasi(id);
};
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 28px 20px;
}

.container h1 {
  font-size: 20px;
  margin-bottom: 20px;
}

.riwayat-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.riwayat-item {
  display: flex;
  align-items: center;
  gap: 16px;
}

.thumb {
  width: 70px;
  height: 70px;
  border-radius: var(--radius);
  object-fit: cover;
}

.info {
  flex: 1;
}

.info h3 {
  font-size: 15px;
  margin-bottom: 4px;
}

.info p {
  font-size: 13px;
  color: var(--gray-400);
}

.info .total {
  color: var(--primary-dark);
  font-weight: 600;
  margin-top: 2px;
}

.actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 12px;
}

.empty-text {
  text-align: center;
  color: var(--gray-400);
  padding: 40px;
}

@media (max-width: 600px) {
  .riwayat-item {
    flex-wrap: wrap;
  }
  .actions {
    flex-direction: row;
    width: 100%;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
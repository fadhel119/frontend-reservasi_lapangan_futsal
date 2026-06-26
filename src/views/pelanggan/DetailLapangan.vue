<template>
  <div>
    <NavbarUser />
    <div class="container">
      <LoadingSpinner v-if="lapanganStore.loading" />

      <div v-else-if="lapangan" class="detail-grid">
        <div class="card foto-card">
          <img :src="fotoUrl" :alt="lapangan.nama_lapangan" />
        </div>

        <div class="card info-card">
          <h1>{{ lapangan.nama_lapangan }}</h1>
          <p class="jenis">{{ lapangan.jenis_lapangan || 'Lapangan Futsal' }}</p>
          <p class="deskripsi">{{ lapangan.deskripsi || 'Tidak ada deskripsi.' }}</p>

          <div class="harga-box">
            <span>Harga Sewa</span>
            <strong>Rp{{ Number(lapangan.harga_per_jam).toLocaleString('id-ID') }} / jam</strong>
          </div>

          <button class="btn btn-primary w-full" @click="router.push(`/reservasi/buat/${lapangan.id_lapangan}`)">
            Pesan Sekarang
          </button>
        </div>
      </div>

      <p v-else class="empty-text">Lapangan tidak ditemukan.</p>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useLapanganStore } from '@/store/lapanganStore';
import NavbarUser from '@/components/common/NavbarUser.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';

const route = useRoute();
const router = useRouter();
const lapanganStore = useLapanganStore();

onMounted(() => {
  lapanganStore.fetchDetail(route.params.id);
});

const lapangan = computed(() => lapanganStore.detail);

const fotoUrl = computed(() => {
  if (!lapangan.value?.foto) return 'https://placehold.co/600x350?text=Lapangan+Futsal';
  return `${import.meta.env.VITE_UPLOAD_BASE_URL}/lapangan/${lapangan.value.foto}`;
});
</script>

<style scoped>
.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 28px 20px;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.foto-card {
  padding: 0;
  overflow: hidden;
}

.foto-card img {
  width: 100%;
  height: 100%;
  min-height: 320px;
  object-fit: cover;
}

.info-card h1 {
  font-size: 22px;
  margin-bottom: 6px;
}

.jenis {
  color: var(--gray-400);
  font-size: 13px;
  margin-bottom: 14px;
}

.deskripsi {
  color: var(--gray-600);
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 20px;
}

.harga-box {
  display: flex;
  flex-direction: column;
  background: var(--primary-light);
  padding: 14px 18px;
  border-radius: var(--radius);
  margin-bottom: 20px;
}

.harga-box span {
  font-size: 12px;
  color: var(--gray-600);
}

.harga-box strong {
  font-size: 18px;
  color: var(--primary-dark);
}

.w-full { width: 100%; }

.empty-text {
  text-align: center;
  color: var(--gray-400);
  padding: 40px;
}

@media (max-width: 768px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>
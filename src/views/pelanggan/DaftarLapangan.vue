<template>
  <div>
    <NavbarUser />
    <div class="container">
      <div class="header-row">
        <h1>Daftar Lapangan</h1>
        <input
          type="text"
          v-model="search"
          placeholder="Cari lapangan..."
          class="search-input"
        />
      </div>

      <LoadingSpinner v-if="lapanganStore.loading" />

      <div v-else class="lapangan-grid">
        <LapanganCard
          v-for="lp in filteredList"
          :key="lp.id_lapangan"
          :lapangan="lp"
          @click="router.push(`/lapangan/${lp.id_lapangan}`)"
        />
      </div>

      <p v-if="!lapanganStore.loading && filteredList.length === 0" class="empty-text">
        Tidak ada lapangan yang ditemukan.
      </p>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useLapanganStore } from '@/store/lapanganStore';
import NavbarUser from '@/components/common/NavbarUser.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import LapanganCard from '@/components/lapangan/LapanganCard.vue';

const router = useRouter();
const lapanganStore = useLapanganStore();
const search = ref('');

onMounted(() => {
  lapanganStore.fetchPublic();
});

const filteredList = computed(() => {
  if (!search.value) return lapanganStore.list;
  return lapanganStore.list.filter((lp) =>
    lp.nama_lapangan.toLowerCase().includes(search.value.toLowerCase())
  );
});
</script>

<style scoped>
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 28px 20px;
}

.header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 22px;
  gap: 16px;
  flex-wrap: wrap;
}

.header-row h1 {
  font-size: 20px;
}

.search-input {
  padding: 10px 14px;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius);
  font-size: 14px;
  min-width: 240px;
  outline: none;
}

.search-input:focus {
  border-color: var(--primary);
}

.lapangan-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.empty-text {
  text-align: center;
  color: var(--gray-400);
  padding: 40px;
}

@media (max-width: 768px) {
  .lapangan-grid {
    grid-template-columns: 1fr;
  }
}
</style>
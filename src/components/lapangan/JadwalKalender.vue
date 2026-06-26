<template>
  <div class="jadwal-kalender">
    <div class="input-group">
      <label>Pilih Tanggal</label>
      <input type="date" v-model="tanggalLocal" :min="todayStr" @change="emitChange" />
    </div>

    <div v-if="loading" class="loading-text">Memuat jadwal...</div>

    <div v-else class="slot-grid">
      <button
        v-for="slot in jamSlots"
        :key="slot"
        type="button"
        class="slot-btn"
        :class="{
          terisi: isSlotTerisi(slot),
          selected: slot === selectedSlot,
        }"
        :disabled="isSlotTerisi(slot)"
        @click="selectSlot(slot)"
      >
        {{ slot }}
      </button>
    </div>

    <p class="hint">
      <span class="dot dot-available"></span> Tersedia
      <span class="dot dot-taken"></span> Sudah dipesan
      <span class="dot dot-selected"></span> Dipilih
    </p>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
  tanggal: { type: String, default: '' },
  jadwalTerisi: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
});

const emit = defineEmits(['update:tanggal', 'select-slot']);

const tanggalLocal = ref(props.tanggal);
const selectedSlot = ref(null);

const todayStr = new Date().toISOString().split('T')[0];

// Generate slot jam 08:00 - 22:00 per 1 jam
const jamSlots = computed(() => {
  const slots = [];
  for (let h = 8; h < 22; h++) {
    slots.push(`${String(h).padStart(2, '0')}:00`);
  }
  return slots;
});

const isSlotTerisi = (slot) => {
  return props.jadwalTerisi.some((j) => {
    return slot >= j.jam_mulai && slot < j.jam_selesai;
  });
};

const selectSlot = (slot) => {
  selectedSlot.value = slot;
  const [h] = slot.split(':').map(Number);
  const jamSelesai = `${String(h + 1).padStart(2, '0')}:00`;
  emit('select-slot', { jam_mulai: slot, jam_selesai: jamSelesai });
};

const emitChange = () => {
  selectedSlot.value = null;
  emit('update:tanggal', tanggalLocal.value);
};

watch(() => props.tanggal, (val) => {
  tanggalLocal.value = val;
});
</script>

<style scoped>
.jadwal-kalender {
  margin-bottom: 10px;
}

.slot-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
  gap: 10px;
  margin: 14px 0;
}

.slot-btn {
  padding: 10px 6px;
  border-radius: var(--radius);
  border: 1px solid var(--gray-200);
  background: white;
  font-size: 13px;
  font-weight: 600;
  color: var(--gray-800);
  transition: all 0.15s;
}

.slot-btn:hover:not(.terisi) {
  border-color: var(--primary);
  background: var(--primary-light);
}

.slot-btn.terisi {
  background: var(--gray-100);
  color: var(--gray-400);
  cursor: not-allowed;
  text-decoration: line-through;
}

.slot-btn.selected {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}

.loading-text {
  padding: 20px;
  text-align: center;
  color: var(--gray-400);
  font-size: 14px;
}

.hint {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--gray-400);
  flex-wrap: wrap;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
  margin-left: 8px;
}
.dot-available { background: white; border: 1px solid var(--gray-200); }
.dot-taken { background: var(--gray-100); }
.dot-selected { background: var(--primary); }
</style>
<template>

  <div>

    <NavbarUser />

    <div class="container">

      <h1>Buat Reservasi</h1>



      <LoadingSpinner v-if="lapanganStore.loading && !lapangan" />



      <div v-else class="form-grid">

        <div class="card">

          <h3>Pilih Tanggal &amp; Jam</h3>

          <JadwalKalender

            :tanggal="tanggal"

            :jadwal-terisi="reservasiStore.jadwalTerisi"

            :loading="reservasiStore.loading"

            @update:tanggal="onTanggalChange"

            @select-slot="onSelectSlot"

          />

        </div>



        <FormReservasiComponent

          :lapangan="lapangan"

          :tanggal="tanggal"

          :slot="selectedSlot"

          :error="error"

          :submitting="submitting"

          @submit="handleSubmit"

        />

      </div>

    </div>

  </div>

</template>



<script setup>

import { ref, computed, onMounted, watch } from 'vue';

import { useRoute, useRouter } from 'vue-router';

import { useLapanganStore } from '@/store/lapanganStore';

import { useReservasiStore } from '@/store/reservasiStore';

import NavbarUser from '@/components/common/NavbarUser.vue';

import LoadingSpinner from '@/components/common/LoadingSpinner.vue';

import JadwalKalender from '@/components/lapangan/JadwalKalender.vue';

import FormReservasiComponent from '@/components/reservasi/FormReservasi.vue';



const route = useRoute();

const router = useRouter();

const lapanganStore = useLapanganStore();

const reservasiStore = useReservasiStore();



const tanggal = ref(new Date().toISOString().split('T')[0]);

const selectedSlot = ref(null);

const error = ref('');

const submitting = ref(false);



const lapangan = computed(() => lapanganStore.detail);



onMounted(async () => {

  await lapanganStore.fetchDetail(route.params.id_lapangan);

  await reservasiStore.fetchJadwal(route.params.id_lapangan, tanggal.value);

});



const onTanggalChange = async (val) => {

  tanggal.value = val;

  selectedSlot.value = null;

  await reservasiStore.fetchJadwal(route.params.id_lapangan, val);

};



const onSelectSlot = (slot) => {

  selectedSlot.value = slot;

  error.value = '';

};



const handleSubmit = async () => {

  if (!selectedSlot.value) return;

  error.value = '';

  submitting.value = true;

  try {

    const reservasi = await reservasiStore.createReservasi({

      id_lapangan: route.params.id_lapangan,

      tanggal: tanggal.value,

      jam_mulai: selectedSlot.value.jam_mulai,

      jam_selesai: selectedSlot.value.jam_selesai,

    });

    router.push(`/reservasi/${reservasi.id_reservasi}/bayar`);

  } catch (err) {

    error.value = err.response?.data?.message || 'Gagal membuat reservasi';

  } finally {

    submitting.value = false;

  }

};

</script>



<style scoped>

.container {

  max-width: 900px;

  margin: 0 auto;

  padding: 28px 20px;

}



.container h1 {

  font-size: 20px;

  margin-bottom: 20px;

}



.form-grid {

  display: grid;

  grid-template-columns: 1.4fr 1fr;

  gap: 20px;

  align-items: start;

}



.form-grid .card h3 {

  margin-bottom: 14px;

  font-size: 15px;

}



@media (max-width: 768px) {

  .form-grid {

    grid-template-columns: 1fr;

  }

}

</style>








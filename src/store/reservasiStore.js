import { defineStore } from 'pinia';
import reservasiService from '@/services/reservasiService';

export const useReservasiStore = defineStore('reservasi', {
  state: () => ({
    riwayat: [],
    jadwalTerisi: [],
    allReservasi: [],
    detail: null,
    loading: false,
    error: null,
  }),

  actions: {
    async fetchJadwal(id_lapangan, tanggal) {
      this.loading = true;
      try {
        const res = await reservasiService.getJadwal(id_lapangan, tanggal);
        this.jadwalTerisi = res.data;
      } catch (err) {
        this.error = err.response?.data?.message || 'Gagal memuat jadwal';
      } finally {
        this.loading = false;
      }
    },

    async createReservasi(data) {
      const res = await reservasiService.create(data);
      return res.data.reservasi;
    },

    async fetchRiwayat() {
      this.loading = true;
      try {
        const res = await reservasiService.getRiwayat();
        this.riwayat = res.data;
      } catch (err) {
        this.error = err.response?.data?.message || 'Gagal memuat riwayat';
      } finally {
        this.loading = false;
      }
    },

    async fetchDetail(id) {
      this.loading = true;
      try {
        const res = await reservasiService.getDetail(id);
        this.detail = res.data;
      } catch (err) {
        this.error = err.response?.data?.message || 'Gagal memuat detail';
      } finally {
        this.loading = false;
      }
    },

    async cancelReservasi(id) {
      await reservasiService.cancel(id);
      await this.fetchRiwayat();
    },

    async fetchAllAdmin(params) {
      this.loading = true;
      try {
        const res = await reservasiService.getAllAdmin(params);
        this.allReservasi = res.data;
      } catch (err) {
        this.error = err.response?.data?.message || 'Gagal memuat data';
      } finally {
        this.loading = false;
      }
    },

    async updateStatus(id, status) {
      await reservasiService.updateStatus(id, status);
      await this.fetchAllAdmin();
    },
  },
});
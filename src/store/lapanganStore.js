import { defineStore } from 'pinia';
import lapanganService from '@/services/lapanganService';

export const useLapanganStore = defineStore('lapangan', {
  state: () => ({
    list: [],
    listAdmin: [],
    detail: null,
    loading: false,
    error: null,
  }),

  actions: {
    async fetchPublic() {
      this.loading = true;
      this.error = null;
      try {
        const res = await lapanganService.getPublic();
        this.list = res.data;
      } catch (err) {
        this.error = err.response?.data?.message || 'Gagal memuat lapangan';
      } finally {
        this.loading = false;
      }
    },

    async fetchAllAdmin() {
      this.loading = true;
      try {
        const res = await lapanganService.getAllAdmin();
        this.listAdmin = res.data;
      } catch (err) {
        this.error = err.response?.data?.message || 'Gagal memuat lapangan';
      } finally {
        this.loading = false;
      }
    },

    async fetchDetail(id) {
      this.loading = true;
      try {
        const res = await lapanganService.getById(id);
        this.detail = res.data;
      } catch (err) {
        this.error = err.response?.data?.message || 'Gagal memuat detail lapangan';
      } finally {
        this.loading = false;
      }
    },

    async createLapangan(formData) {
      await lapanganService.create(formData);
      await this.fetchAllAdmin();
    },

    async updateLapangan(id, formData) {
      await lapanganService.update(id, formData);
      await this.fetchAllAdmin();
    },

    async deleteLapangan(id) {
      await lapanganService.delete(id);
      await this.fetchAllAdmin();
    },
  },
});
import api from './api';

export default {
  getJadwal(id_lapangan, tanggal) {
    return api.get('/reservasi/jadwal', { params: { id_lapangan, tanggal } });
  },
  create(data) {
    return api.post('/reservasi', data);
  },
  getRiwayat() {
    return api.get('/reservasi/riwayat');
  },
  getDetail(id) {
    return api.get(`/reservasi/${id}`);
  },
  cancel(id) {
    return api.put(`/reservasi/${id}/batal`);
  },
  // Admin
  getAllAdmin(params) {
    return api.get('/reservasi/admin/all', { params });
  },
  updateStatus(id, status) {
    return api.put(`/reservasi/admin/${id}/status`, { status });
  },
};
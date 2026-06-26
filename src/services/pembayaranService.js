import api from './api';

export default {
  upload(formData) {
    return api.post('/pembayaran', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getStatus(id_reservasi) {
    return api.get(`/pembayaran/status/${id_reservasi}`);
  },
  // Admin
  getPending() {
    return api.get('/pembayaran/admin/pending');
  },
  terima(id) {
    return api.put(`/pembayaran/admin/${id}/terima`);
  },
  tolak(id) {
    return api.put(`/pembayaran/admin/${id}/tolak`);
  },
};
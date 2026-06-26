import api from './api';

export default {
  getPublic() {
    return api.get('/lapangan');
  },
  getById(id) {
    return api.get(`/lapangan/${id}`);
  },
  // Admin
  getAllAdmin() {
    return api.get('/lapangan/admin/all');
  },
  create(formData) {
    return api.post('/lapangan', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  update(id, formData) {
    return api.put(`/lapangan/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  delete(id) {
    return api.delete(`/lapangan/${id}`);
  },
};
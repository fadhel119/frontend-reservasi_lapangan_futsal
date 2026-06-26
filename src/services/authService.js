import api from './api';

export default {
  registerPelanggan(data) {
    return api.post('/auth/register', data);
  },
  loginPelanggan(data) {
    return api.post('/auth/login', data);
  },
  loginAdmin(data) {
    return api.post('/auth/admin/login', data);
  },
  getProfil() {
    return api.get('/users/profil');
  },
  updateProfil(data) {
    return api.put('/users/profil', data);
  },
  updatePassword(data) {
    return api.put('/users/profil/password', data);
  },
};
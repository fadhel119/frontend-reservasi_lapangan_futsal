import { defineStore } from 'pinia';
import authService from '@/services/authService';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null,
    user: null,
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === 'admin',
    isPelanggan: (state) => state.user?.role === 'pelanggan',
  },

  actions: {
    loadFromStorage() {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');
      if (token && user) {
        this.token = token;
        this.user = JSON.parse(user);
      }
    },

    setAuth(token, user) {
      this.token = token;
      this.user = user;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    },

    async loginPelanggan(payload) {
      const res = await authService.loginPelanggan(payload);
      this.setAuth(res.data.token, res.data.user);
      return res.data;
    },

    async loginAdmin(payload) {
      const res = await authService.loginAdmin(payload);
      this.setAuth(res.data.token, res.data.user);
      return res.data;
    },

    async registerPelanggan(payload) {
      const res = await authService.registerPelanggan(payload);
      this.setAuth(res.data.token, res.data.user);
      return res.data;
    },

    updateUserLocal(data) {
      this.user = { ...this.user, ...data };
      localStorage.setItem('user', JSON.stringify(this.user));
    },

    logout() {
      this.token = null;
      this.user = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
  },
});
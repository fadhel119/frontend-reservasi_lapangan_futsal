import { createRouter, createWebHistory } from 'vue-router';

// Auth
import Login from '@/views/auth/Login.vue';
import Register from '@/views/auth/Register.vue';

// Pelanggan
import DashboardPelanggan from '@/views/pelanggan/Dashboard.vue';
import DaftarLapangan from '@/views/pelanggan/DaftarLapangan.vue';
import DetailLapangan from '@/views/pelanggan/DetailLapangan.vue';
import FormReservasi from '@/views/pelanggan/FormReservasi.vue';
import UploadPembayaran from '@/views/pelanggan/UploadPembayaran.vue';
import RiwayatReservasi from '@/views/pelanggan/RiwayatReservasi.vue';
import Profil from '@/views/pelanggan/Profil.vue';

// Admin
import DashboardAdmin from '@/views/admin/Dashboard.vue';
import KelolaLapangan from '@/views/admin/KelolaLapangan.vue';
import KelolaPelanggan from '@/views/admin/KelolaPelanggan.vue';
import KelolaReservasi from '@/views/admin/KelolaReservasi.vue';
import KelolaJadwal from '@/views/admin/KelolaJadwal.vue';
import VerifikasiPembayaran from '@/views/admin/VerifikasiPembayaran.vue';
import LaporanTransaksi from '@/views/admin/LaporanTransaksi.vue';

const routes = [
  // Tidak pakai redirect di sini, dihandle di guard
  { path: '/login', name: 'Login', component: Login },
  { path: '/register', name: 'Register', component: Register },

  // Pelanggan
  {
    path: '/dashboard',
    name: 'DashboardPelanggan',
    component: DashboardPelanggan,
    meta: { requiresAuth: true, role: 'pelanggan' },
  },
  {
    path: '/lapangan',
    name: 'DaftarLapangan',
    component: DaftarLapangan,
    meta: { requiresAuth: true, role: 'pelanggan' },
  },
  {
    path: '/lapangan/:id',
    name: 'DetailLapangan',
    component: DetailLapangan,
    meta: { requiresAuth: true, role: 'pelanggan' },
  },
  {
    path: '/reservasi/buat/:id_lapangan',
    name: 'FormReservasi',
    component: FormReservasi,
    meta: { requiresAuth: true, role: 'pelanggan' },
  },
  {
    path: '/reservasi/:id/bayar',
    name: 'UploadPembayaran',
    component: UploadPembayaran,
    meta: { requiresAuth: true, role: 'pelanggan' },
  },
  {
    path: '/riwayat',
    name: 'RiwayatReservasi',
    component: RiwayatReservasi,
    meta: { requiresAuth: true, role: 'pelanggan' },
  },
  {
    path: '/profil',
    name: 'Profil',
    component: Profil,
    meta: { requiresAuth: true, role: 'pelanggan' },
  },

  // Admin
  {
    path: '/admin/dashboard',
    name: 'DashboardAdmin',
    component: DashboardAdmin,
    meta: { requiresAuth: true, role: 'admin' },
  },
  {
    path: '/admin/lapangan',
    name: 'KelolaLapangan',
    component: KelolaLapangan,
    meta: { requiresAuth: true, role: 'admin' },
  },
  {
    path: '/admin/pelanggan',
    name: 'KelolaPelanggan',
    component: KelolaPelanggan,
    meta: { requiresAuth: true, role: 'admin' },
  },
  {
    path: '/admin/reservasi',
    name: 'KelolaReservasi',
    component: KelolaReservasi,
    meta: { requiresAuth: true, role: 'admin' },
  },
  {
    path: '/admin/jadwal',
    name: 'KelolaJadwal',
    component: KelolaJadwal,
    meta: { requiresAuth: true, role: 'admin' },
  },
  {
    path: '/admin/pembayaran',
    name: 'VerifikasiPembayaran',
    component: VerifikasiPembayaran,
    meta: { requiresAuth: true, role: 'admin' },
  },
  {
    path: '/admin/laporan',
    name: 'LaporanTransaksi',
    component: LaporanTransaksi,
    meta: { requiresAuth: true, role: 'admin' },
  },

  // Catch all
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: Login },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from) => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const isLoggedIn = !!token;
  const role = user?.role || null;

  // Akses root /
  if (to.path === '/') {
    if (!isLoggedIn) return { name: 'Login' };
    if (role === 'admin') return { name: 'DashboardAdmin' };
    return { name: 'DashboardPelanggan' };
  }

  // Sudah login, akses halaman login/register
  if ((to.name === 'Login' || to.name === 'Register') && isLoggedIn) {
    if (role === 'admin') return { name: 'DashboardAdmin' };
    return { name: 'DashboardPelanggan' };
  }

  // Belum login, akses halaman protected
  if (to.meta.requiresAuth && !isLoggedIn) {
    return { name: 'Login' };
  }

  // Role tidak sesuai
  if (to.meta.role && role !== to.meta.role) {
    if (role === 'admin') return { name: 'DashboardAdmin' };
    if (role === 'pelanggan') return { name: 'DashboardPelanggan' };
    return { name: 'Login' };
  }

  // Lanjut normal
  return true;
});

export default router;
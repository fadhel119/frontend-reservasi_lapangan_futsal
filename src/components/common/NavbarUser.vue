<template>
  <header class="navbar">
    <router-link to="/dashboard" class="brand">⚽ Futsal Reservasi</router-link>

    <nav class="nav-links" :class="{ open: menuOpen }">
      <router-link to="/dashboard" @click="menuOpen = false">Dashboard</router-link>
      <router-link to="/lapangan" @click="menuOpen = false">Lapangan</router-link>
      <router-link to="/riwayat" @click="menuOpen = false">Riwayat</router-link>
      <router-link to="/profil" @click="menuOpen = false">Profil</router-link>
      <button class="btn btn-outline logout-btn" @click="handleLogout">Logout</button>
    </nav>

    <button class="burger" @click="menuOpen = !menuOpen">☰</button>
  </header>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/store/authStore';

const router = useRouter();
const authStore = useAuthStore();
const menuOpen = ref(false);

const handleLogout = () => {
  authStore.logout();
  router.push('/login');
};
</script>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 28px;
  background: white;
  box-shadow: var(--shadow);
  position: sticky;
  top: 0;
  z-index: 50;
}

.brand {
  font-weight: 700;
  font-size: 18px;
  color: var(--primary-dark);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 22px;
}

.nav-links a {
  font-size: 14px;
  font-weight: 500;
  color: var(--gray-600);
}

.nav-links a.router-link-active {
  color: var(--primary-dark);
  font-weight: 700;
}

.logout-btn {
  padding: 6px 14px;
}

.burger {
  display: none;
  background: none;
  border: none;
  font-size: 22px;
}

@media (max-width: 768px) {
  .burger {
    display: block;
  }
  .nav-links {
    position: absolute;
    top: 60px;
    right: 0;
    left: 0;
    background: white;
    flex-direction: column;
    gap: 16px;
    padding: 20px;
    display: none;
    box-shadow: var(--shadow);
  }
  .nav-links.open {
    display: flex;
  }
}
</style>
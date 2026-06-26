<template>
  <header class="navbar-admin">
    <button class="burger" @click="$emit('toggle-sidebar')">☰</button>
    <h2 class="page-title">{{ title }}</h2>
    <div class="admin-info">
      <span>{{ authStore.user?.nama }}</span>
      <button class="btn btn-outline" @click="handleLogout">Logout</button>
    </div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/store/authStore';

defineProps({ title: { type: String, default: 'Dashboard Admin' } });
defineEmits(['toggle-sidebar']);

const router = useRouter();
const authStore = useAuthStore();

const handleLogout = () => {
  authStore.logout();
  router.push('/login');
};
</script>

<style scoped>
.navbar-admin {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 24px;
  background: white;
  box-shadow: var(--shadow);
}

.page-title {
  font-size: 17px;
  font-weight: 700;
  color: var(--gray-800);
}

.admin-info {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 14px;
  color: var(--gray-600);
}

.burger {
  display: none;
  background: none;
  border: none;
  font-size: 20px;
}

@media (max-width: 900px) {
  .burger { display: block; }
}
</style>
<template>
  <div class="admin-layout">
    <SidebarAdmin :open="sidebarOpen" />
    <div class="admin-main">
      <NavbarAdmin title="Kelola Pelanggan" @toggle-sidebar="sidebarOpen = !sidebarOpen" />

      <div class="container">
        <div class="toolbar">
          <h2>Daftar Pelanggan</h2>
          <input
            type="text"
            v-model="keyword"
            placeholder="Cari nama / email..."
            class="search-input"
            @input="handleSearch"
          />
        </div>

        <LoadingSpinner v-if="loading" />

        <div v-else class="table-wrap card">
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Nama</th>
                <th>Email</th>
                <th>No. HP</th>
                <th>Alamat</th>
                <th>Terdaftar</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(p, idx) in list" :key="p.id_pelanggan">
                <td>{{ idx + 1 }}</td>
                <td>{{ p.nama }}</td>
                <td>{{ p.email }}</td>
                <td>{{ p.no_hp }}</td>
                <td>{{ p.alamat || '-' }}</td>
                <td>{{ formatDate(p.created_at) }}</td>
                <td>
                  <button class="btn btn-danger btn-sm" @click="handleDelete(p.id_pelanggan)">Hapus</button>
                </td>
              </tr>
              <tr v-if="list.length === 0">
                <td colspan="7" class="empty-text">Tidak ada pelanggan ditemukan.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '@/services/api';
import SidebarAdmin from '@/components/common/SidebarAdmin.vue';
import NavbarAdmin from '@/components/common/NavbarAdmin.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';

const sidebarOpen = ref(false);
const loading = ref(false);
const list = ref([]);
const keyword = ref('');
let searchTimer = null;

const fetchAll = async () => {
  loading.value = true;
  try {
    const res = await api.get('/users/admin/pelanggan');
    list.value = res.data;
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

const handleSearch = () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(async () => {
    if (!keyword.value.trim()) {
      await fetchAll();
      return;
    }
    loading.value = true;
    try {
      const res = await api.get('/users/admin/pelanggan/search', {
        params: { keyword: keyword.value },
      });
      list.value = res.data;
    } catch (err) {
      console.error(err);
    } finally {
      loading.value = false;
    }
  }, 400);
};

const handleDelete = async (id) => {
  if (!confirm('Yakin ingin menghapus akun pelanggan ini?')) return;
  try {
    await api.delete(`/users/admin/pelanggan/${id}`);
    await fetchAll();
  } catch (err) {
    alert(err.response?.data?.message || 'Gagal menghapus pelanggan');
  }
};

const formatDate = (val) => {
  if (!val) return '-';
  return new Date(val).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
};

onMounted(fetchAll);
</script>

<style scoped>
.admin-layout { display: flex; min-height: 100vh; }
.admin-main { flex: 1; display: flex; flex-direction: column; overflow: auto; }
.container { padding: 28px 24px; }

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
  gap: 14px;
  flex-wrap: wrap;
}

.toolbar h2 { font-size: 18px; }

.search-input {
  padding: 10px 14px;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius);
  font-size: 14px;
  min-width: 240px;
  outline: none;
}

.search-input:focus { border-color: var(--primary); }

.table-wrap { overflow-x: auto; padding: 0; }

table { width: 100%; border-collapse: collapse; font-size: 14px; }
thead tr { background: var(--gray-100); }
th, td { padding: 12px 14px; text-align: left; border-bottom: 1px solid var(--gray-200); }

.btn-sm { padding: 6px 12px; font-size: 12px; }

.empty-text { text-align: center; color: var(--gray-400); padding: 30px; }
</style>
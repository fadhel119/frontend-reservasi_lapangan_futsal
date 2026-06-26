<template>
  <div class="admin-layout">
    <SidebarAdmin :open="sidebarOpen" />
    <div class="admin-main">
      <NavbarAdmin title="Kelola Lapangan" @toggle-sidebar="sidebarOpen = !sidebarOpen" />

      <div class="container">
        <div class="toolbar">
          <h2>Daftar Lapangan</h2>
          <button class="btn btn-primary" @click="openModal()">+ Tambah Lapangan</button>
        </div>

        <LoadingSpinner v-if="lapanganStore.loading" />

        <div v-else class="table-wrap card">
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Foto</th>
                <th>Nama</th>
                <th>Jenis</th>
                <th>Harga/Jam</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(lp, idx) in lapanganStore.listAdmin" :key="lp.id_lapangan">
                <td>{{ idx + 1 }}</td>
                <td>
                  <img :src="getFoto(lp.foto)" class="thumb" />
                </td>
                <td>{{ lp.nama_lapangan }}</td>
                <td>{{ lp.jenis_lapangan || '-' }}</td>
                <td>Rp{{ Number(lp.harga_per_jam).toLocaleString('id-ID') }}</td>
                <td>
                  <span class="badge" :class="lp.status === 'aktif' ? 'badge-disetujui' : 'badge-dibatalkan'">
                    {{ lp.status }}
                  </span>
                </td>
                <td class="action-cell">
                  <button class="btn btn-outline btn-sm" @click="openModal(lp)">Edit</button>
                  <button class="btn btn-danger btn-sm" @click="handleDelete(lp.id_lapangan)">Hapus</button>
                </td>
              </tr>
              <tr v-if="lapanganStore.listAdmin.length === 0">
                <td colspan="7" class="empty-text">Belum ada lapangan.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Modal Tambah/Edit -->
    <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
      <div class="modal card">
        <h3>{{ editTarget ? 'Edit Lapangan' : 'Tambah Lapangan' }}</h3>
        <form @submit.prevent="handleSave">
          <div class="input-group">
            <label>Nama Lapangan</label>
            <input type="text" v-model="form.nama_lapangan" required />
          </div>
          <div class="input-group">
            <label>Jenis Lapangan</label>
            <input type="text" v-model="form.jenis_lapangan" placeholder="Rumput Sintetis, Vinyl, Semen..." />
          </div>
          <div class="input-group">
            <label>Deskripsi</label>
            <textarea v-model="form.deskripsi" rows="3"></textarea>
          </div>
          <div class="input-group">
            <label>Harga per Jam (Rp)</label>
            <input type="number" v-model="form.harga_per_jam" min="0" required />
          </div>
          <div class="input-group" v-if="editTarget">
            <label>Status</label>
            <select v-model="form.status">
              <option value="aktif">Aktif</option>
              <option value="nonaktif">Nonaktif</option>
            </select>
          </div>
          <div class="input-group">
            <label>Foto (opsional)</label>
            <input type="file" accept="image/*" @change="onFotoChange" />
          </div>

          <p v-if="formError" class="error-text">{{ formError }}</p>

          <div class="modal-actions">
            <button type="button" class="btn btn-outline" @click="closeModal">Batal</button>
            <button type="submit" class="btn btn-primary" :disabled="saving">
              {{ saving ? 'Menyimpan...' : 'Simpan' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useLapanganStore } from '@/store/lapanganStore';
import SidebarAdmin from '@/components/common/SidebarAdmin.vue';
import NavbarAdmin from '@/components/common/NavbarAdmin.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';

const sidebarOpen = ref(false);
const lapanganStore = useLapanganStore();

const showModal = ref(false);
const editTarget = ref(null);
const saving = ref(false);
const formError = ref('');
const fotoFile = ref(null);

const form = ref({
  nama_lapangan: '',
  jenis_lapangan: '',
  deskripsi: '',
  harga_per_jam: '',
  status: 'aktif',
});

onMounted(() => {
  lapanganStore.fetchAllAdmin();
});

const getFoto = (foto) => {
  if (!foto) return 'https://placehold.co/60x60?text=⚽';
  return `${import.meta.env.VITE_UPLOAD_BASE_URL}/lapangan/${foto}`;
};

const openModal = (lp = null) => {
  editTarget.value = lp;
  formError.value = '';
  fotoFile.value = null;
  if (lp) {
    form.value = {
      nama_lapangan: lp.nama_lapangan,
      jenis_lapangan: lp.jenis_lapangan || '',
      deskripsi: lp.deskripsi || '',
      harga_per_jam: lp.harga_per_jam,
      status: lp.status,
    };
  } else {
    form.value = { nama_lapangan: '', jenis_lapangan: '', deskripsi: '', harga_per_jam: '', status: 'aktif' };
  }
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  editTarget.value = null;
};

const onFotoChange = (e) => {
  fotoFile.value = e.target.files[0];
};

const handleSave = async () => {
  formError.value = '';
  saving.value = true;
  try {
    const fd = new FormData();
    fd.append('nama_lapangan', form.value.nama_lapangan);
    fd.append('jenis_lapangan', form.value.jenis_lapangan);
    fd.append('deskripsi', form.value.deskripsi);
    fd.append('harga_per_jam', form.value.harga_per_jam);
    if (editTarget.value) fd.append('status', form.value.status);
    if (fotoFile.value) fd.append('foto', fotoFile.value);

    if (editTarget.value) {
      await lapanganStore.updateLapangan(editTarget.value.id_lapangan, fd);
    } else {
      await lapanganStore.createLapangan(fd);
    }
    closeModal();
  } catch (err) {
    formError.value = err.response?.data?.message || 'Gagal menyimpan data';
  } finally {
    saving.value = false;
  }
};

const handleDelete = async (id) => {
  if (!confirm('Yakin ingin menghapus lapangan ini?')) return;
  try {
    await lapanganStore.deleteLapangan(id);
  } catch (err) {
    alert(err.response?.data?.message || 'Gagal menghapus lapangan');
  }
};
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
}

.toolbar h2 { font-size: 18px; }

.table-wrap { overflow-x: auto; padding: 0; }

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

thead tr {
  background: var(--gray-100);
}

th, td {
  padding: 12px 14px;
  text-align: left;
  border-bottom: 1px solid var(--gray-200);
}

.thumb {
  width: 52px;
  height: 52px;
  border-radius: 8px;
  object-fit: cover;
}

.action-cell {
  display: flex;
  gap: 8px;
}

.btn-sm { padding: 6px 12px; font-size: 12px; }

.empty-text {
  text-align: center;
  color: var(--gray-400);
  padding: 30px;
}

.error-text { color: var(--danger); font-size: 13px; margin-bottom: 12px; }

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 20px;
}

.modal {
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal h3 { font-size: 16px; margin-bottom: 16px; }

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
}
</style>
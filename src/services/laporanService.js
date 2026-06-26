import api from './api';

export default {
  getDashboard() {
    return api.get('/laporan/dashboard');
  },
  getTransaksi(start_date, end_date) {
    return api.get('/laporan/transaksi', { params: { start_date, end_date } });
  },
  exportPDF(start_date, end_date) {
    return api.get('/laporan/transaksi/export/pdf', {
      params: { start_date, end_date },
      responseType: 'blob',
    });
  },
  exportExcel(start_date, end_date) {
    return api.get('/laporan/transaksi/export/excel', {
      params: { start_date, end_date },
      responseType: 'blob',
    });
  },
};
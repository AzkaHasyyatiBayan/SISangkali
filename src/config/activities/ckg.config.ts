export const CKG_CONFIG = {
  id: 'ckg',
  name: 'CKG (Contribution of Growth)',
  description: 'Penimbangan dan pengukuran balita untuk deteksi stunting',
  fields: {
    nik: { type: 'string', required: true, label: 'NIK' },
    nama: { type: 'string', required: true, label: 'Nama Lengkap' },
    jenisKelamin: { type: 'string', required: true, label: 'Jenis Kelamin', options: ['L', 'P'] },
    tanggalLahir: { type: 'date', required: true, label: 'Tanggal Lahir' },
    beratBadan: { type: 'number', required: true, label: 'Berat Badan (kg)' },
    tinggiBadan: { type: 'number', required: true, label: 'Tinggi Badan (cm)' },
    lingkarKepala: { type: 'number', required: false, label: 'Lingkar Kepala (cm)' },
    alamat: { type: 'string', required: false, label: 'Alamat' },
    desa: { type: 'string', required: false, label: 'Desa/Kelurahan' },
  },
  calculatedFields: {
    usia: {
      formula: 'calculateAge(tanggalLahir)',
      label: 'Usia (tahun)',
    },
    statusGizi: {
      formula: 'calculateNutritionStatus(beratBadan, tinggiBadan, usia)',
      label: 'Status Gizi',
    },
  },
  validation: {
    nik: { pattern: /^[0-9]{16}$/, message: 'NIK harus 16 digit angka' },
    beratBadan: { min: 0, max: 100, message: 'Berat badan tidak valid' },
    tinggiBadan: { min: 0, max: 150, message: 'Tinggi badan tidak valid' },
  },
  chart: {
    type: 'line',
    dataKey: 'beratBadan',
    xAxis: 'tanggal',
  },
}
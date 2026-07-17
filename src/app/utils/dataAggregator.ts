// app/utils/dataAggregator.ts
import { PatientData, RawSheetData } from '@/types/patient';

/**
 * Mengaggregasi data dari multiple sheets berdasarkan NIK
 */
export function aggregatePatientData(sheetDataList: RawSheetData[]): PatientData[] {
  const patientMap = new Map<string, PatientData>();

  sheetDataList.forEach(({ sheetName, data }) => {
    data.forEach((row) => {
      // Cari NIK (case insensitive)
      const nik = row['nik'] || row['NIK'] || row['Nik'];
      if (!nik) return;

      // Jika pasien belum ada, buat baru
      if (!patientMap.has(nik)) {
        patientMap.set(nik, {
          nik: String(nik),
          nama: row['nama'] || row['Nama'] || '',
          sumberData: [sheetName],
        });
      }

      // Update data pasien
      const patient = patientMap.get(nik)!;

      // Merge data dari berbagai sheet
      const fields = ['tekananDarah', 'tinggiBadan', 'beratBadan', 'suhu', 'gulaDarah'];
      fields.forEach((field) => {
        // Cari field dengan berbagai format
        const value = row[field] || row[field.toLowerCase()] || row[field.toUpperCase()];
        if (value && !patient[field]) {
          patient[field] = String(value);
        }
      });

      // Tambahkan sumber data jika belum ada
      if (!patient.sumberData.includes(sheetName)) {
        patient.sumberData.push(sheetName);
      }
    });
  });

  return Array.from(patientMap.values());
}

/**
 * Filter data berdasarkan kata kunci
 */
export function filterPatientData(
  data: PatientData[],
  keyword: string
): PatientData[] {
  if (!keyword) return data;
  
  const term = keyword.toLowerCase();
  return data.filter(
    (item) =>
      item.nik?.toLowerCase().includes(term) ||
      item.nama?.toLowerCase().includes(term)
  );
}

/**
 * Sort data berdasarkan field tertentu
 */
export function sortPatientData(
  data: PatientData[],
  sortBy: keyof PatientData,
  order: 'asc' | 'desc' = 'asc'
): PatientData[] {
  const sorted = [...data];
  
  sorted.sort((a, b) => {
    const aValue = a[sortBy] || '';
    const bValue = b[sortBy] || '';
    const comparison = String(aValue).localeCompare(String(bValue));
    return order === 'asc' ? comparison : -comparison;
  });

  return sorted;
}
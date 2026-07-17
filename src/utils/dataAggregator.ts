import { PatientData, RawSheetData } from './types/patient';

export function aggregatePatientData(data: RawSheetData[]): PatientData[] {
  if (!data || data.length === 0) return [];

  return data.flat().map((row: any) => ({
    nik: row.nik || row.NIK,
    nama: row.nama || row.Nama,
    tekananDarah: row.tekananDarah || row['Tekanan Darah'],
    tinggiBadan: row.tinggiBadan || row['Tinggi Badan'],
    suhu: row.suhu || row.Suhu,
    ...row,
  }));
}
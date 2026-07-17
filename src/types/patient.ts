// src/types/patient.ts

export interface PatientData {
  nik: string;
  nama: string;
  tekananDarah?: string;
  tinggiBadan?: string | number;
  beratBadan?: string | number;
  suhu?: string | number;
  gulaDarah?: string;
  sumberData?: string[];
  createdAt?: string;
  updatedAt?: string;
  [key: string]: string | number | string[] | undefined;
}

export interface RawSheetData {
  sheetName: string;
  data: Record<string, string>[];
}

export interface SyncConfig {
  sheetNames: string[];
  autoSync: boolean;
  syncInterval: number;
  lastSync?: Date | string;
  lastSyncStatus?: 'success' | 'error' | 'pending';
}

export interface SyncStatus {
  isSyncing: boolean;
  lastSyncTime?: Date | string;
  totalRecords: number;
  error?: string;
}
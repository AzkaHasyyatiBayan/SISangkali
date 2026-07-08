export interface Petugas {
  id: string
  nama: string
  nip?: string
  role?: string
  createdAt: Date
  updatedAt: Date
}

export interface Desa {
  id: string
  nama: string
  kecamatan?: string
  createdAt: Date
}

export interface Kegiatan {
  id: string
  nama: string
  slug: string
  deskripsi?: string
  config?: Record<string, unknown>
  createdAt: Date
  updatedAt: Date
}

export interface KegiatanData {
  id: string
  kegiatanId: string
  desaId?: string
  nik?: string
  nama: string
  data: Record<string, unknown>
  tanggal: Date
  bulan: number
  tahun: number
  petugasId?: string
  sumber: string
  createdAt: Date
  updatedAt: Date
}
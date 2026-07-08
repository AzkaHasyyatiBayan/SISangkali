interface TemplateRow {
  [key: string]: unknown
}

interface MappedCKGData {
  nik?: string
  nama?: string
  beratBadan?: number
  tinggiBadan?: number
}

export function mapCkgTemplate(row: TemplateRow): MappedCKGData {
  return {
    nik: row['NIK'] as string | undefined,
    nama: row['NAMA LENGKAP'] as string | undefined,
    beratBadan: row['BERAT BADAN'] as number | undefined,
    tinggiBadan: row['TINGGI BADAN'] as number | undefined
  }
}
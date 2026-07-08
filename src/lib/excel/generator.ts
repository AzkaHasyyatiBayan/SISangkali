import * as XLSX from 'xlsx'
import type { KegiatanData, Desa } from '@prisma/client'

// Interface custom yang include relasi desa
interface KegiatanDataWithDesa extends KegiatanData {
  desa: Desa | null
}

export async function generateExcel(data: KegiatanDataWithDesa[], activity: string): Promise<Buffer> {
  const workbook = XLSX.utils.book_new()
  
  let worksheetData: unknown[][] = []
  
  if (activity === 'ckg') {
    worksheetData = [
      ['NO', 'NIK', 'NAMA', 'JK', 'TANGGAL LAHIR', 'USIA', 'BERAT BADAN (kg)', 'TINGGI BADAN (cm)', 'LINGKAR KEPALA (cm)', 'ALAMAT', 'DESA'],
      ...data.map((item, index) => [
        index + 1,
        item.nik || '',
        item.nama || '',
        (item.data as Record<string, unknown>)?.jenisKelamin || '',
        (item.data as Record<string, unknown>)?.tanggalLahir || '',
        (item.data as Record<string, unknown>)?.usia || '',
        (item.data as Record<string, unknown>)?.beratBadan || '',
        (item.data as Record<string, unknown>)?.tinggiBadan || '',
        (item.data as Record<string, unknown>)?.lingkarKepala || '',
        (item.data as Record<string, unknown>)?.alamat || '',
        item.desa?.nama || '',
      ])
    ]
  } else if (activity === 'prolanis') {
    worksheetData = [
      ['NO', 'NIK', 'NAMA', 'UMUR', 'ALAMAT', 'GULA DARAH', 'CHOLESTEROL', 'Hba1c', 'UREUM', 'MIKROALBUMIN', 'KREATININ'],
      ...data.map((item, index) => [
        index + 1,
        item.nik || '',
        item.nama || '',
        (item.data as Record<string, unknown>)?.umur || '',
        (item.data as Record<string, unknown>)?.alamat || '',
        (item.data as Record<string, unknown>)?.gulaDarah || '',
        (item.data as Record<string, unknown>)?.cholesterol || '',
        (item.data as Record<string, unknown>)?.hba1c || '',
        (item.data as Record<string, unknown>)?.ureum || '',
        (item.data as Record<string, unknown>)?.mikroalbumin || '',
        (item.data as Record<string, unknown>)?.kreatinin || '',
      ])
    ]
  }
  
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData)
  
  worksheet['!cols'] = [
    { wch: 5 }, { wch: 20 }, { wch: 30 }, { wch: 5 }, { wch: 15 },
    { wch: 10 }, { wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 30 }, { wch: 20 },
  ]
  
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Data')
  
  const excelBuffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' })
  
  return Buffer.from(excelBuffer)
}
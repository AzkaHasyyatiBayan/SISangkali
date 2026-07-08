import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import type { KegiatanData, Desa } from '@prisma/client'

// Interface custom yang include relasi desa
interface KegiatanDataWithDesa extends KegiatanData {
  desa: Desa | null
}

export async function generatePDF(data: KegiatanDataWithDesa[], activity: string): Promise<Buffer> {
  const doc = new jsPDF()
  
  doc.setFontSize(16)
  doc.text('PUSKESMAS SANGKALI', 105, 20, { align: 'center' })
  doc.setFontSize(12)
  
  if (activity === 'ckg') {
    doc.text('LAPORAN CKG (CONTRIBUTION OF GROWTH)', 105, 30, { align: 'center' })
  } else if (activity === 'prolanis') {
    doc.text('REGISTER HASIL LABORATORIUM PROLANIS', 105, 30, { align: 'center' })
  }
  
  let headers: string[] = []
  let rows: (string | number)[][] = []
  
  if (activity === 'ckg') {
    headers = ['NO', 'NIK', 'NAMA', 'JK', 'USIA', 'BB (kg)', 'TB (cm)', 'LK (cm)', 'DESA']
    rows = data.map((item, index) => [
      index + 1,
      item.nik || '',
      item.nama || '',
      String((item.data as Record<string, unknown>)?.jenisKelamin || ''),
      String((item.data as Record<string, unknown>)?.usia || ''),
      String((item.data as Record<string, unknown>)?.beratBadan || ''),
      String((item.data as Record<string, unknown>)?.tinggiBadan || ''),
      String((item.data as Record<string, unknown>)?.lingkarKepala || ''),
      item.desa?.nama || '',
    ])
  } else if (activity === 'prolanis') {
    headers = ['NO', 'NIK', 'NAMA', 'UMUR', 'GULA DARAH', 'CHOLESTEROL', 'Hba1c', 'UREUM']
    rows = data.map((item, index) => [
      index + 1,
      item.nik || '',
      item.nama || '',
      String((item.data as Record<string, unknown>)?.umur || ''),
      String((item.data as Record<string, unknown>)?.gulaDarah || ''),
      String((item.data as Record<string, unknown>)?.cholesterol || ''),
      String((item.data as Record<string, unknown>)?.hba1c || ''),
      String((item.data as Record<string, unknown>)?.ureum || ''),
    ])
  }
  
  autoTable(doc, {
    head: [headers],
    body: rows,
    startY: 40,
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: [30, 58, 95], textColor: [255, 255, 255] },
    alternateRowStyles: { fillColor: [240, 244, 248] },
  })
  
  const pageCount = doc.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setFontSize(8)
    doc.text(`Halaman ${i} dari ${pageCount}`, 105, doc.internal.pageSize.height - 10, { align: 'center' })
  }
  
  return Buffer.from(doc.output('arraybuffer'))
}
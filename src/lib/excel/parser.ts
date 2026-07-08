import * as XLSX from 'xlsx'

interface CKGData {
  nik?: string
  nama?: string
  jenisKelamin?: string
  tanggalLahir?: string
  beratBadan?: number
  tinggiBadan?: number
  lingkarKepala?: number
  alamat?: string
  desa?: string
}

interface ProlanisData {
  nik?: string
  nama?: string
  umur?: number
  alamat?: string
  rt?: string
  rw?: string
  noKis?: string
  gulaDarahPuasa?: number
  gulaDarah2JamPP?: number
  cholesterolTotal?: number
  tg?: number
  hdl?: number
  ldl?: number
  hba1c?: number
  ureum?: number
  mikroalbumin?: number
  kreatinin?: number
  keterangan?: string
  desa?: string // ← TAMBAHKAN INI
}

type ParsedData = CKGData | ProlanisData

export async function parseExcelFile(buffer: ArrayBuffer, activity: string): Promise<ParsedData[]> {
  const workbook = XLSX.read(buffer, { type: 'array' })
  const sheetName = workbook.SheetNames[0]
  const worksheet = workbook.Sheets[sheetName]
  
  const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as unknown[][]
  const headers = jsonData[0] as string[]
  
  const data: ParsedData[] = []
  
  for (let i = 1; i < jsonData.length; i++) {
    const row = jsonData[i] as unknown[]
    
    if (!row || row.length === 0) continue
    
    const record: Record<string, unknown> = {}
    
    headers.forEach((header, index) => {
      const value = row[index]
      if (value !== undefined && value !== null && value !== '') {
        const key = String(header).toLowerCase().replace(/\s+/g, '')
        record[key] = value
      }
    })
    
    if (activity === 'ckg') {
      const ckgRecord: CKGData = {
        nik: record['nik'] as string | undefined,
        nama: (record['nama'] || record['namalengkap']) as string | undefined,
        jenisKelamin: (record['jeniskelamin'] || record['jk']) as string | undefined,
        tanggalLahir: record['tanggallahir'] as string | undefined,
        beratBadan: record['beratbadan'] ? Number(record['beratbadan']) : undefined,
        tinggiBadan: record['tinggibadan'] ? Number(record['tinggibadan']) : undefined,
        lingkarKepala: record['lingkarkepala'] ? Number(record['lingkarkepala']) : undefined,
        alamat: record['alamat'] as string | undefined,
        desa: (record['desa'] || record['kelurahan']) as string | undefined,
      }
      data.push(ckgRecord)
    } else if (activity === 'prolanis') {
      const prolanisRecord: ProlanisData = {
        nik: record['nik'] as string | undefined,
        nama: record['nama'] as string | undefined,
        umur: record['umur'] ? Number(record['umur']) : undefined,
        alamat: record['alamat'] as string | undefined,
        rt: record['rt'] as string | undefined,
        rw: record['rw'] as string | undefined,
        noKis: record['nokis'] as string | undefined,
        gulaDarahPuasa: record['puasa'] ? Number(record['puasa']) : undefined,
        gulaDarah2JamPP: record['2jampp'] ? Number(record['2jampp']) : undefined,
        cholesterolTotal: record['cholestotal'] ? Number(record['cholestotal']) : undefined,
        tg: record['tg'] ? Number(record['tg']) : undefined,
        hdl: record['hdl'] ? Number(record['hdl']) : undefined,
        ldl: record['ldl'] ? Number(record['ldl']) : undefined,
        hba1c: record['hba1c'] ? Number(record['hba1c']) : undefined,
        ureum: record['ureum'] ? Number(record['ureum']) : undefined,
        mikroalbumin: record['mikroalbumin'] ? Number(record['mikroalbumin']) : undefined,
        kreatinin: record['kreatinin'] ? Number(record['kreatinin']) : undefined,
        keterangan: record['keterangan'] as string | undefined,
        desa: (record['desa'] || record['kelurahan']) as string | undefined,
      }
      data.push(prolanisRecord)
    }
  }
  
  return data
}
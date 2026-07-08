import { google } from 'googleapis'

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

type SheetData = CKGData | ProlanisData

export async function readGoogleSheet(spreadsheetId: string, activity: string): Promise<SheetData[]> {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  })

  const sheets = google.sheets({ version: 'v4', auth })

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: 'A1:Z1000',
  })

  const rows = response.data.values as string[][] | undefined

  if (!rows || rows.length === 0) {
    return []
  }

  const headers = rows[0]
  const data: SheetData[] = []

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i]
    
    if (!row || row.length === 0) continue

    const record: Record<string, string> = {}
    
    headers.forEach((header, index) => {
      const value = row[index]
      if (value !== undefined && value !== null && value !== '') {
        const key = header.toLowerCase().replace(/\s+/g, '')
        record[key] = value
      }
    })

    if (activity === 'ckg') {
      const ckgRecord: CKGData = {
        nik: record['nik'],
        nama: record['nama'] || record['namalengkap'],
        jenisKelamin: record['jeniskelamin'] || record['jk'],
        tanggalLahir: record['tanggallahir'],
        beratBadan: record['beratbadan'] ? Number(record['beratbadan']) : undefined,
        tinggiBadan: record['tinggibadan'] ? Number(record['tinggibadan']) : undefined,
        lingkarKepala: record['lingkarkepala'] ? Number(record['lingkarkepala']) : undefined,
        alamat: record['alamat'],
        desa: record['desa'] || record['kelurahan'],
      }
      data.push(ckgRecord)
    } else if (activity === 'prolanis') {
      const prolanisRecord: ProlanisData = {
        nik: record['nik'],
        nama: record['nama'],
        umur: record['umur'] ? Number(record['umur']) : undefined,
        alamat: record['alamat'],
        rt: record['rt'],
        rw: record['rw'],
        noKis: record['nokis'],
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
        keterangan: record['keterangan'],
        desa: record['desa'] || record['kelurahan'],
      }
      data.push(prolanisRecord)
    }
  }

  return data
}
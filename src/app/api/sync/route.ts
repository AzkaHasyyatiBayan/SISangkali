import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'
import { readSheetData } from '../../../lib/sync/google-auth'
import type { Prisma } from '@prisma/client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { activity, spreadsheetId, sheetName = 'Sheet1' } = body

    const finalSpreadsheetId = spreadsheetId || process.env.GOOGLE_SPREADSHEET_ID

    if (!finalSpreadsheetId) {
      return NextResponse.json(
        { error: 'Spreadsheet ID tidak ditemukan' },
        { status: 400 }
      )
    }

    const range = `${sheetName}!A1:Z1000`
    const rows = await readSheetData(finalSpreadsheetId, range)

    if (!rows || rows.length === 0) {
      return NextResponse.json(
        { error: 'Tidak ada data di spreadsheet' },
        { status: 400 }
      )
    }

    const headers = rows[0] as string[]
    const data: Array<Record<string, unknown>> = []

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i] as string[]
      
      if (!row || row.length === 0 || !row[0]) continue

      const record: Record<string, unknown> = {}
      
      headers.forEach((header, index) => {
        const value = row[index]
        if (value !== undefined && value !== null && value !== '') {
          const key = header.toLowerCase()
            .replace(/\s+/g, '')
            .replace(/[()]/g, '')
          record[key] = value
        }
      })

      if (activity === 'ckg') {
        data.push({
          nik: record['nik'] || '',
          nama: record['nama'] || record['namalengkap'] || 'Unknown',
          jenisKelamin: record['jeniskelamin'] || record['jk'] || 'L',
          tanggalLahir: record['tanggallahir'] || '',
          beratBadan: record['beratbadan'] || record['bb'] || 0,
          tinggiBadan: record['tinggibadan'] || record['tb'] || 0,
          lingkarKepala: record['lingkarkepala'] || record['lk'] || 0,
          alamat: record['alamat'] || '',
          desa: record['desa'] || record['kelurahan'] || '',
        })
      } else if (activity === 'prolanis') {
        data.push({
          nik: record['nik'] || '',
          nama: record['nama'] || 'Unknown',
          umur: record['umur'] || 0,
          alamat: record['alamat'] || '',
          rt: record['rt'] || '',
          rw: record['rw'] || '',
          noKis: record['nokis'] || '',
          gulaDarahPuasa: record['guladarah'] || record['puasa'] || 0,
          gulaDarah2JamPP: record['2jampp'] || 0,
          cholesterolTotal: record['cholestotal'] || record['cholesterol'] || 0,
          tg: record['tg'] || 0,
          hdl: record['hdl'] || 0,
          ldl: record['ldl'] || 0,
          hba1c: record['hba1c'] || 0,
          ureum: record['ureum'] || 0,
          mikroalbumin: record['mikroalbumin'] || 0,
          kreatinin: record['kreatinin'] || 0,
          keterangan: record['keterangan'] || '',
          desa: record['desa'] || record['kelurahan'] || '',
        })
      }
    }

    const kegiatan = await prisma.kegiatan.findUnique({
      where: { slug: activity },
    })

    if (!kegiatan) {
      return NextResponse.json(
        { error: 'Kegiatan tidak ditemukan' },
        { status: 404 }
      )
    }

    const today = new Date()
    const insertedData = []

    for (const row of data) {
      let desa = null
      if (row.desa) {
        desa = await prisma.desa.upsert({
          where: { nama: row.desa as string },
          update: {},
          create: { nama: row.desa as string },
        })
      }

      const existingData = await prisma.kegiatanData.findFirst({
        where: {
          kegiatanId: kegiatan.id,
          nik: row.nik as string,
          bulan: today.getMonth() + 1,
          tahun: today.getFullYear(),
        },
      })

      let record
      if (existingData) {
        record = await prisma.kegiatanData.update({
          where: { id: existingData.id },
          data: {
            nama: row.nama as string,
            data: JSON.parse(JSON.stringify(row)) as Prisma.InputJsonValue,
            desaId: desa?.id,
            sumber: 'sync',
            updatedAt: new Date(),
          },
        })
      } else {
        record = await prisma.kegiatanData.create({
          data: {
            kegiatanId: kegiatan.id,
            desaId: desa?.id,
            nik: row.nik as string,
            nama: row.nama as string,
            data: JSON.parse(JSON.stringify(row)) as Prisma.InputJsonValue,
            tanggal: today,
            bulan: today.getMonth() + 1,
            tahun: today.getFullYear(),
            sumber: 'sync',
          },
        })
      }

      insertedData.push(record)
    }

    return NextResponse.json({
      success: true,
      message: `${insertedData.length} data berhasil di-sync`,
      count: insertedData.length,
    })
  } catch (error) {
    console.error('Error syncing data:', error)
    return NextResponse.json(
      { error: 'Gagal sync data', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
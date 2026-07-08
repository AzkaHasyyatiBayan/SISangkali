import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'
import { parseExcelFile } from '../../../lib/excel/parser'
import type { Prisma } from '@prisma/client'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const activity = formData.get('activity') as string

    if (!file || !activity) {
      return NextResponse.json(
        { error: 'File dan activity harus diisi' },
        { status: 400 }
      )
    }

    const buffer = await file.arrayBuffer()
    const data = await parseExcelFile(buffer, activity)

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
          where: { nama: row.desa },
          update: {},
          create: { nama: row.desa },
        })
      }

      const record = await prisma.kegiatanData.create({
        data: {
          kegiatanId: kegiatan.id,
          desaId: desa?.id,
          nik: row.nik || '',
          nama: row.nama || 'Unknown',
          data: JSON.parse(JSON.stringify(row)) as Prisma.InputJsonValue,
          tanggal: today,
          bulan: today.getMonth() + 1,
          tahun: today.getFullYear(),
          sumber: 'upload',
        },
      })

      insertedData.push(record)
    }

    return NextResponse.json({
      success: true,
      message: `${insertedData.length} data berhasil diupload`,
    })
  } catch (error) {
    console.error('Error uploading file:', error)
    return NextResponse.json(
      { error: 'Gagal upload file' },
      { status: 500 }
    )
  }
}
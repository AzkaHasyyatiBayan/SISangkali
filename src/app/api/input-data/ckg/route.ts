import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const kegiatan = await prisma.kegiatan.findUnique({ where: { slug: 'ckg' } })
    if (!kegiatan) return NextResponse.json({ error: 'Kegiatan tidak ditemukan' }, { status: 404 })

    const today = new Date()
    const data = await prisma.kegiatanData.create({
      data: {
        kegiatanId: kegiatan.id,
        nik: body.nik,
        nama: body.nama,
        data: {
          jenisKelamin: body.jenisKelamin,
          tanggalLahir: body.tanggalLahir,
          beratBadan: parseFloat(body.beratBadan),
          tinggiBadan: parseFloat(body.tinggiBadan),
          lingkarKepala: body.lingkarKepala ? parseFloat(body.lingkarKepala) : null,
        },
        tanggal: today,
        bulan: today.getMonth() + 1,
        tahun: today.getFullYear(),
        sumber: 'manual',
      },
    })

    return NextResponse.json({ success: true, data }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Gagal menyimpan data' }, { status: 500 })
  }
}
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Find or create kegiatan CKG
    const kegiatan = await prisma.kegiatan.findUnique({
      where: { slug: 'ckg' },
    })

    if (!kegiatan) {
      return NextResponse.json(
        { error: 'Kegiatan CKG tidak ditemukan' },
        { status: 404 }
      )
    }

    // Find or create desa
    let desa = null
    if (body.desa) {
      desa = await prisma.desa.upsert({
        where: { nama: body.desa },
        update: {},
        create: { nama: body.desa },
      })
    }

    // Calculate usia from tanggalLahir
    const tanggalLahir = new Date(body.tanggalLahir)
    const today = new Date()
    const usia = today.getFullYear() - tanggalLahir.getFullYear()

    // Create data
    const data = await prisma.kegiatanData.create({
      data: {
        kegiatanId: kegiatan.id,
        desaId: desa?.id,
        nik: body.nik,
        nama: body.nama,
        data: {
          jenisKelamin: body.jenisKelamin,
          tanggalLahir: body.tanggalLahir,
          usia: usia,
          beratBadan: parseFloat(body.beratBadan),
          tinggiBadan: parseFloat(body.tinggiBadan),
          lingkarKepala: body.lingkarKepala ? parseFloat(body.lingkarKepala) : null,
          alamat: body.alamat,
        },
        tanggal: new Date(),
        bulan: today.getMonth() + 1,
        tahun: today.getFullYear(),
        sumber: 'manual',
      },
    })

    return NextResponse.json({ success: true, data }, { status: 201 })
  } catch (error) {
    console.error('Error creating CKG data:', error)
    return NextResponse.json(
      { error: 'Gagal menyimpan data' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const bulan = searchParams.get('bulan')
    const tahun = searchParams.get('tahun')

    const data = await prisma.kegiatanData.findMany({
      where: {
        kegiatan: {
          slug: 'ckg',
        },
        ...(bulan && { bulan: parseInt(bulan) }),
        ...(tahun && { tahun: parseInt(tahun) }),
      },
      include: {
        desa: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json({ data })
  } catch (error) {
    console.error('Error fetching CKG data:', error)
    return NextResponse.json(
      { error: 'Gagal mengambil data' },
      { status: 500 }
    )
  }
}
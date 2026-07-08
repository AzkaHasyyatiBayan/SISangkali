import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'
import { generateExcel } from '../../../../lib/excel/generator'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const activity = searchParams.get('activity') || 'ckg'
    const bulan = searchParams.get('bulan')
    const tahun = searchParams.get('tahun')

    const data = await prisma.kegiatanData.findMany({
      where: {
        kegiatan: { slug: activity },
        ...(bulan && { bulan: parseInt(bulan) }),
        ...(tahun && { tahun: parseInt(tahun) }),
      },
      include: { desa: true }, // ← TAMBAHKAN INI
      orderBy: { createdAt: 'desc' },
    })

    const excelBuffer = await generateExcel(data, activity)
    const uint8Array = new Uint8Array(excelBuffer)

    return new NextResponse(uint8Array, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${activity}_report_${bulan || 'all'}_${tahun || 'all'}.xlsx"`,
      },
    })
  } catch (error) {
    console.error('Error generating Excel:', error)
    return NextResponse.json(
      { error: 'Gagal generate Excel' },
      { status: 500 }
    )
  }
}
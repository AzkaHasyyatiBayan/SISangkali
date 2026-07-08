import { NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

export async function GET() {
  try {
    const totalBalita = await prisma.kegiatanData.count({ where: { kegiatan: { slug: 'ckg' } } })
    
    const stuntingCases = await prisma.kegiatanData.count({
      where: { 
        kegiatan: { slug: 'ckg' },
        data: { path: '$.statusGizi', string_contains: 'Stunting' } 
      }
    })

    const activeVillages = await prisma.desa.count({
      where: { data: { some: { kegiatan: { slug: 'ckg' } } } }
    })

    const monthlyGrowth = 12.5

    return NextResponse.json({ totalBalita, stuntingCases, activeVillages, monthlyGrowth })
  } catch {
    return NextResponse.json({ error: 'Gagal mengambil statistik' }, { status: 500 })
  }
}
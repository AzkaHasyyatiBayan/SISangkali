import { prisma } from '../lib/prisma'

export async function getDashboardStats() {
  const totalBalita = await prisma.kegiatanData.count({ where: { kegiatan: { slug: 'ckg' } } })
  const stuntingCases = await prisma.kegiatanData.count({ where: { kegiatan: { slug: 'ckg' }, data: { path: '$.statusGizi', string_contains: 'Stunting' } } })
  return { totalBalita, stuntingCases }
}
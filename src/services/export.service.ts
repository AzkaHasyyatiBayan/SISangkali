import { prisma } from '../lib/prisma'

export async function getExportData(activity: string, bulan?: number, tahun?: number) {
  return prisma.kegiatanData.findMany({
    where: {
      kegiatan: { slug: activity },
      ...(bulan && { bulan }),
      ...(tahun && { tahun }),
    },
    include: { desa: true },
    orderBy: { createdAt: 'desc' },
  })
}
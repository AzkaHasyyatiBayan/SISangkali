import { prisma } from '../lib/prisma'

export async function checkDuplicateNIK(kegiatanSlug: string, nik: string, bulan: number, tahun: number) {
  const kegiatan = await prisma.kegiatan.findUnique({ where: { slug: kegiatanSlug } })
  if (!kegiatan) return false
  
  const exists = await prisma.kegiatanData.findFirst({
    where: { kegiatanId: kegiatan.id, nik, bulan, tahun },
  })
  return !!exists
}
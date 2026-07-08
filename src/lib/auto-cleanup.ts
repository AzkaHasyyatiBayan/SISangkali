import { prisma } from './prisma'
export async function cleanupOldData(days: number) {
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - days)
  await prisma.kegiatanData.deleteMany({ where: { createdAt: { lt: cutoff } } })
}
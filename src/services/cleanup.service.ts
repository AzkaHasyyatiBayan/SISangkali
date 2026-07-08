import { prisma } from '../lib/prisma'

export async function cleanupOldData(days: number) {
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - days)
  const result = await prisma.kegiatanData.deleteMany({ where: { createdAt: { lt: cutoff } } })
  return result.count
}
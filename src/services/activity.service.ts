import { prisma } from '../lib/prisma'
import type { KegiatanData } from '@prisma/client'

export const ActivityService = {
  getAll: (slug: string): Promise<KegiatanData[]> => 
    prisma.kegiatanData.findMany({ where: { kegiatan: { slug } } }),
  
  create: (data: Parameters<typeof prisma.kegiatanData.create>[0]['data']): Promise<KegiatanData> => 
    prisma.kegiatanData.create({ data }),
  
  delete: (id: string): Promise<KegiatanData> => 
    prisma.kegiatanData.delete({ where: { id } })
}
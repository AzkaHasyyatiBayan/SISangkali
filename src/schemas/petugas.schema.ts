import { z } from 'zod'
export const petugasSchema = z.object({ nama: z.string(), nip: z.string().optional() })
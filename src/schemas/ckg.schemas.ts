import { z } from 'zod'
export const ckgSchema = z.object({
  nik: z.string().length(16),
  nama: z.string().min(3),
  beratBadan: z.coerce.number().min(0),
  tinggiBadan: z.coerce.number().min(0)
})
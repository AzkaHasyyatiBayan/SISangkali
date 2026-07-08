import { z } from 'zod'

export const prolanisSchema = z.object({
  nik: z.string().optional(),
  nama: z.string().min(3, 'Nama minimal 3 karakter'),
  umur: z.number().optional(),
  alamat: z.string().optional(),
  rt: z.string().optional(),
  rw: z.string().optional(),
  noKis: z.string().optional(),
  gulaDarahPuasa: z.number().min(0, 'Gula darah tidak boleh negatif'),
  gulaDarah2JamPP: z.number().optional(),
  cholesterolTotal: z.number().optional(),
  tg: z.number().optional(),
  hdl: z.number().optional(),
  ldl: z.number().optional(),
  hba1c: z.number().optional(),
  ureum: z.number().optional(),
  mikroalbumin: z.number().optional(),
  kreatinin: z.number().optional(),
  keterangan: z.string().optional(),
  desa: z.string().optional(),
})

export type ProlanisFormData = z.infer<typeof prolanisSchema>
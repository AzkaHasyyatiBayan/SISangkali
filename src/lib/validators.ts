import { z } from 'zod'
export const nikSchema = z.string().length(16, 'NIK harus 16 digit')
export const numberSchema = z.coerce.number().min(0)
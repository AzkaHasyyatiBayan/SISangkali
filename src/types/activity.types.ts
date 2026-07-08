export type ActivitySlug = 'ckg' | 'prolanis' | 'prolinis'

export interface ActivityData {
  id: string
  kegiatanId: string
  nama: string
  data: Record<string, unknown>
}
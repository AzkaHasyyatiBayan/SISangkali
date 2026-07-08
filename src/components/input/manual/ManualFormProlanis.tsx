'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { prolanisSchema, type ProlanisFormData } from '../../../schemas/prolanis.schema'
import { toast } from 'sonner'

export function ManualFormProlanis() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ProlanisFormData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(prolanisSchema) as any,
  })

  const onSubmit = async (data: ProlanisFormData) => {
    try {
      const res = await fetch('/api/input-data/prolanis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      
      if (res.ok) {
        toast.success('Data PROLANIS berhasil disimpan!')
        reset()
      } else {
        toast.error('Gagal menyimpan data')
      }
    } catch {
      toast.error('Terjadi kesalahan')
    }
  }

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <form onSubmit={handleSubmit(onSubmit as any)} className="grid grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">NIK</label>
        <input {...register('nik')} className="w-full p-2 border rounded" placeholder="NIK" />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">Nama *</label>
        <input {...register('nama')} className="w-full p-2 border rounded" placeholder="Nama lengkap" />
        {errors.nama && <p className="text-red-500 text-xs mt-1">{errors.nama.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">Umur</label>
        <input {...register('umur')} type="number" className="w-full p-2 border rounded" placeholder="Umur" />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">Alamat</label>
        <input {...register('alamat')} className="w-full p-2 border rounded" placeholder="Alamat" />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">RT</label>
        <input {...register('rt')} className="w-full p-2 border rounded" placeholder="RT" />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">RW</label>
        <input {...register('rw')} className="w-full p-2 border rounded" placeholder="RW" />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">No KIS</label>
        <input {...register('noKis')} className="w-full p-2 border rounded" placeholder="No KIS" />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">Gula Darah Puasa *</label>
        <input {...register('gulaDarahPuasa', { valueAsNumber: true })} type="number" step="0.1" className="w-full p-2 border rounded" placeholder="mg/dL" />
        {errors.gulaDarahPuasa && <p className="text-red-500 text-xs mt-1">{errors.gulaDarahPuasa.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">Gula Darah 2 Jam PP</label>
        <input {...register('gulaDarah2JamPP', { valueAsNumber: true })} type="number" step="0.1" className="w-full p-2 border rounded" placeholder="mg/dL" />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">Cholesterol Total</label>
        <input {...register('cholesterolTotal', { valueAsNumber: true })} type="number" step="0.1" className="w-full p-2 border rounded" placeholder="mg/dL" />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">Trigliserida (TG)</label>
        <input {...register('tg', { valueAsNumber: true })} type="number" step="0.1" className="w-full p-2 border rounded" placeholder="mg/dL" />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">HDL</label>
        <input {...register('hdl', { valueAsNumber: true })} type="number" step="0.1" className="w-full p-2 border rounded" placeholder="mg/dL" />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">LDL</label>
        <input {...register('ldl', { valueAsNumber: true })} type="number" step="0.1" className="w-full p-2 border rounded" placeholder="mg/dL" />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">HbA1c</label>
        <input {...register('hba1c', { valueAsNumber: true })} type="number" step="0.1" className="w-full p-2 border rounded" placeholder="%" />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">Ureum</label>
        <input {...register('ureum', { valueAsNumber: true })} type="number" step="0.1" className="w-full p-2 border rounded" placeholder="mg/dL" />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">Kreatinin</label>
        <input {...register('kreatinin', { valueAsNumber: true })} type="number" step="0.1" className="w-full p-2 border rounded" placeholder="mg/dL" />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">Mikroalbumin</label>
        <input {...register('mikroalbumin', { valueAsNumber: true })} type="number" step="0.1" className="w-full p-2 border rounded" placeholder="mg/L" />
      </div>

      <div className="col-span-2">
        <label className="block text-sm font-medium text-navy-700 mb-1">Keterangan</label>
        <input {...register('keterangan')} className="w-full p-2 border rounded" placeholder="Keterangan tambahan" />
      </div>

      <button type="submit" className="col-span-2 bg-navy-900 text-white p-3 rounded-lg hover:bg-navy-800 transition-colors font-medium">
        Simpan Data PROLANIS
      </button>
    </form>
  )
}
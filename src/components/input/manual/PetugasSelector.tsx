'use client'

import { DAFTAR_NAMA } from '../../../config/activities/petugas'

interface PetugasSelectorProps {
  value1: string
  value2: string
  onChange1: (value: string) => void
  onChange2: (value: string) => void
}

export function PetugasSelector({ value1, value2, onChange1, onChange2 }: PetugasSelectorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-navy-700 mb-2">
          Petugas 1 <span className="text-red-500">*</span>
        </label>
        <select
          value={value1}
          onChange={(e) => onChange1(e.target.value)}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
        >
          <option value="">Pilih petugas...</option>
          {DAFTAR_NAMA.map((nama) => (
            <option key={nama} value={nama} disabled={nama === value2}>
              {nama}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-2">
          Petugas 2 (Opsional)
        </label>
        <select
          value={value2}
          onChange={(e) => onChange2(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
        >
          <option value="">Pilih petugas...</option>
          {DAFTAR_NAMA.map((nama) => (
            <option key={nama} value={nama} disabled={nama === value1}>
              {nama}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
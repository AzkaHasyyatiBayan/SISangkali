'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Save, X } from 'lucide-react'
import { PetugasSelector } from './PetugasSelector'

export function ManualFormCKG() {
  const [formData, setFormData] = useState({
    nik: '',
    nama: '',
    jenisKelamin: 'L',
    tanggalLahir: '',
    beratBadan: '',
    tinggiBadan: '',
    lingkarKepala: '',
    alamat: '',
    desa: '',
    petugas1: '',
    petugas2: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const response = await fetch('/api/activities/ckg', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      
      if (response.ok) {
        alert('Data berhasil disimpan!')
        setFormData({
          nik: '',
          nama: '',
          jenisKelamin: 'L',
          tanggalLahir: '',
          beratBadan: '',
          tinggiBadan: '',
          lingkarKepala: '',
          alamat: '',
          desa: '',
          petugas1: '',
          petugas2: '',
        })
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Gagal menyimpan data')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Data Pasien */}
      <div>
        <h3 className="text-lg font-semibold text-navy-900 mb-4">Data Pasien</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-2">
              NIK <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="nik"
              value={formData.nik}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
              placeholder="3201xxxxxxxxxxxx"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-700 mb-2">
              Nama Lengkap <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="nama"
              value={formData.nama}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
              placeholder="Nama lengkap balita"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-700 mb-2">
              Jenis Kelamin <span className="text-red-500">*</span>
            </label>
            <select
              name="jenisKelamin"
              value={formData.jenisKelamin}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
            >
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-700 mb-2">
              Tanggal Lahir <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="tanggalLahir"
              value={formData.tanggalLahir}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
            />
          </div>
        </div>
      </div>

      {/* Data Pengukuran */}
      <div>
        <h3 className="text-lg font-semibold text-navy-900 mb-4">Data Pengukuran</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-2">
              Berat Badan (kg) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              step="0.1"
              name="beratBadan"
              value={formData.beratBadan}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
              placeholder="0.0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-700 mb-2">
              Tinggi Badan (cm) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              step="0.1"
              name="tinggiBadan"
              value={formData.tinggiBadan}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
              placeholder="0.0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-700 mb-2">
              Lingkar Kepala (cm)
            </label>
            <input
              type="number"
              step="0.1"
              name="lingkarKepala"
              value={formData.lingkarKepala}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
              placeholder="0.0"
            />
          </div>
        </div>
      </div>

      {/* Alamat & Lokasi */}
      <div>
        <h3 className="text-lg font-semibold text-navy-900 mb-4">Alamat & Lokasi</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-2">
              Alamat
            </label>
            <input
              type="text"
              name="alamat"
              value={formData.alamat}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
              placeholder="Alamat lengkap"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-700 mb-2">
              Desa/Kelurahan
            </label>
            <input
              type="text"
              name="desa"
              value={formData.desa}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
              placeholder="Nama desa"
            />
          </div>
        </div>
      </div>

      {/* Petugas */}
      <div>
        <h3 className="text-lg font-semibold text-navy-900 mb-4">Petugas Pemeriksa</h3>
        <PetugasSelector
          value1={formData.petugas1}
          value2={formData.petugas2}
          onChange1={(val) => setFormData({ ...formData, petugas1: val })}
          onChange2={(val) => setFormData({ ...formData, petugas2: val })}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 pt-4 border-t border-gray-200">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="flex items-center gap-2 px-6 py-3 bg-navy-900 text-white rounded-lg hover:bg-navy-800 transition-colors shadow-md"
        >
          <Save className="w-5 h-5" />
          <span className="font-medium">Simpan Data</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => setFormData({
            nik: '',
            nama: '',
            jenisKelamin: 'L',
            tanggalLahir: '',
            beratBadan: '',
            tinggiBadan: '',
            lingkarKepala: '',
            alamat: '',
            desa: '',
            petugas1: '',
            petugas2: '',
          })}
          className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-navy-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <X className="w-5 h-5" />
          <span className="font-medium">Reset</span>
        </motion.button>
      </div>
    </motion.form>
  )
}
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, File, X, Download } from 'lucide-react'

interface FileUploaderProps {
  activity: string
}

export function FileUploader({ activity }: FileUploaderProps) {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)
    formData.append('activity', activity)

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        alert('File berhasil diupload!')
        setFile(null)
      } else {
        alert('Gagal upload file')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error saat upload')
    } finally {
      setUploading(false)
    }
  }

  const downloadTemplate = () => {
    // Download template Excel
    window.open(`/templates/${activity}_template.xlsx`, '_blank')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Download Template */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Download className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-semibold text-blue-900 mb-1">Download Template</h4>
            <p className="text-sm text-blue-700 mb-3">
              Download template Excel terlebih dahulu, isi data sesuai format, lalu upload kembali
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={downloadTemplate}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span className="text-sm font-medium">Download Template {activity.toUpperCase()}</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-navy-500 transition-colors">
        <input
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleFileChange}
          className="hidden"
          id="file-upload"
        />
        
        {!file ? (
          <label htmlFor="file-upload" className="cursor-pointer">
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-navy-700 font-medium mb-2">
              Klik untuk upload file atau drag & drop
            </p>
            <p className="text-sm text-navy-500">
              Format: Excel (.xlsx, .xls) atau CSV
            </p>
          </label>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 p-4 bg-gray-50 rounded-lg">
              <File className="w-8 h-8 text-green-600" />
              <div className="text-left">
                <p className="font-medium text-navy-900">{file.name}</p>
                <p className="text-sm text-navy-600">
                  {(file.size / 1024).toFixed(2)} KB
                </p>
              </div>
              <button
                onClick={() => setFile(null)}
                className="ml-4 p-1 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleUpload}
              disabled={uploading}
              className="flex items-center gap-2 px-6 py-3 bg-navy-900 text-white rounded-lg hover:bg-navy-800 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed mx-auto"
            >
              <Upload className="w-5 h-5" />
              <span className="font-medium">
                {uploading ? 'Uploading...' : 'Upload File'}
              </span>
            </motion.button>
          </div>
        )}
      </div>
    </motion.div>
  )
}
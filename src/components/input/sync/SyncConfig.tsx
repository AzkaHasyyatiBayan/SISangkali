'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { RefreshCw, CheckCircle, AlertCircle } from 'lucide-react'

interface SyncConfigProps {
  activity: string
}

export function SyncConfig({ activity }: SyncConfigProps) {
  const [spreadsheetUrl, setSpreadsheetUrl] = useState('')
  const [syncing, setSyncing] = useState(false)
  const [syncStatus, setSyncStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSync = async () => {
    if (!spreadsheetUrl) return

    setSyncing(true)
    setSyncStatus('idle')

    try {
      const response = await fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activity,
          spreadsheetUrl,
        }),
      })

      if (response.ok) {
        setSyncStatus('success')
        alert('Sync berhasil!')
      } else {
        setSyncStatus('error')
        alert('Sync gagal')
      }
    } catch (error) {
      console.error('Error:', error)
      setSyncStatus('error')
      alert('Error saat sync')
    } finally {
      setSyncing(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Info */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <RefreshCw className="w-5 h-5 text-green-600 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-semibold text-green-900 mb-1">Google Sheets Sync</h4>
            <p className="text-sm text-green-700">
              Sinkronisasi data otomatis dari Google Sheets. Pastikan spreadsheet sudah di-share ke service account.
            </p>
          </div>
        </div>
      </div>

      {/* Config Form */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-navy-700 mb-2">
            URL Google Spreadsheet
          </label>
          <input
            type="url"
            value={spreadsheetUrl}
            onChange={(e) => setSpreadsheetUrl(e.target.value)}
            placeholder="https://docs.google.com/spreadsheets/d/..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
          />
          <p className="text-xs text-navy-500 mt-1">
            Paste URL lengkap dari Google Spreadsheet yang akan di-sync
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSync}
          disabled={syncing || !spreadsheetUrl}
          className="flex items-center gap-2 px-6 py-3 bg-navy-900 text-white rounded-lg hover:bg-navy-800 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RefreshCw className={`w-5 h-5 ${syncing ? 'animate-spin' : ''}`} />
          <span className="font-medium">
            {syncing ? 'Syncing...' : 'Sync Sekarang'}
          </span>
        </motion.button>

        {/* Status */}
        {syncStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 p-4 bg-green-50 border border-green-200 rounded-lg"
          >
            <CheckCircle className="w-5 h-5 text-green-600" />
            <p className="text-sm text-green-700 font-medium">
              Sync berhasil! Data telah diperbarui.
            </p>
          </motion.div>
        )}

        {syncStatus === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg"
          >
            <AlertCircle className="w-5 h-5 text-red-600" />
            <p className="text-sm text-red-700 font-medium">
              Sync gagal. Periksa URL dan pastikan spreadsheet sudah di-share.
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
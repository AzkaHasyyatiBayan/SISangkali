'use client'

import { motion } from 'framer-motion'
import { Edit, Upload, RefreshCw } from 'lucide-react'

interface InputModeSelectorProps {
  mode: 'manual' | 'upload' | 'sync'
  onModeChange: (mode: 'manual' | 'upload' | 'sync') => void
}

export function InputModeSelector({ mode, onModeChange }: InputModeSelectorProps) {
  const modes = [
    {
      id: 'manual' as const,
      title: 'Input Manual',
      description: 'Input data satu per satu melalui form',
      icon: Edit,
    },
    {
      id: 'upload' as const,
      title: 'Upload File',
      description: 'Upload file Excel/CSV template',
      icon: Upload,
    },
    {
      id: 'sync' as const,
      title: 'Sync Spreadsheet',
      description: 'Sinkronisasi dari Google Sheets',
      icon: RefreshCw,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {modes.map((m) => {
        const Icon = m.icon
        const isActive = mode === m.id
        
        return (
          <motion.button
            key={m.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onModeChange(m.id)}
            className={`flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-all duration-200 ${
              isActive
                ? 'border-navy-900 bg-navy-50 shadow-lg'
                : 'border-gray-200 hover:border-navy-300 hover:bg-gray-50'
            }`}
          >
            <div className={`p-3 rounded-full ${
              isActive ? 'bg-navy-900 text-white' : 'bg-gray-100 text-navy-700'
            }`}>
              <Icon className="w-6 h-6" />
            </div>
            <div className="text-center">
              <p className={`font-semibold ${isActive ? 'text-navy-900' : 'text-navy-700'}`}>
                {m.title}
              </p>
              <p className="text-xs text-navy-600 mt-1">{m.description}</p>
            </div>
          </motion.button>
        )
      })}
    </div>
  )
}
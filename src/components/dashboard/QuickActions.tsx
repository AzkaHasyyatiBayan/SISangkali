'use client'

import { motion } from 'framer-motion'
import { FileText, FileSpreadsheet } from 'lucide-react'

export function QuickActions() {
  return (
    <div className="flex gap-3">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
      >
        <FileSpreadsheet className="w-4 h-4 text-green-600" />
        <span className="text-sm font-medium text-navy-700">Export Excel</span>
      </motion.button>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-4 py-2 bg-navy-900 text-white rounded-lg hover:bg-navy-800 transition-colors shadow-md"
      >
        <FileText className="w-4 h-4" />
        <span className="text-sm font-medium">Export PDF</span>
      </motion.button>
    </div>
  )
}
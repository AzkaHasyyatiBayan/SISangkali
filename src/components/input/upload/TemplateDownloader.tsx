'use client'
import { motion } from 'framer-motion'
import { Download } from 'lucide-react'

export function TemplateDownloader({ activity }: { activity: string }) {
  const handleDownload = () => {
    // Logic to download template file from /public/templates/
    const link = document.createElement('a')
    link.href = `/templates/${activity}_template.xlsx`
    link.download = `${activity}_template.xlsx`
    link.click()
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleDownload}
      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
    >
      <Download className="w-4 h-4" />
      <span className="text-sm font-medium">Download Template {activity.toUpperCase()}</span>
    </motion.button>
  )
}
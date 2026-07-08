'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'

interface SummaryCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  trend?: string
  color?: 'blue' | 'green' | 'red' | 'purple'
}

export function SummaryCard({ title, value, icon: Icon, trend, color = 'blue' }: SummaryCardProps) {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    red: 'from-red-500 to-red-600',
    purple: 'from-purple-500 to-purple-600',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-navy-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-navy-900">{value}</p>
          {trend && (
            <p className="text-xs text-green-600 mt-2 font-medium">
              {trend} dari bulan lalu
            </p>
          )}
        </div>
        <div className={`bg-linear-to-br ${colorClasses[color]} p-3 rounded-lg shadow-md`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  )
}
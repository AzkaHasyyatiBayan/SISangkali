'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, TrendingDown } from 'lucide-react'

const topVillages = [
  { rank: 1, desa: 'Tamanjaya', kasus: 15, trend: -5 },
  { rank: 2, desa: 'Sumelap', kasus: 14, trend: -3 },
  { rank: 3, desa: 'Sangkali', kasus: 12, trend: -2 },
  { rank: 4, desa: 'Mugarsari', kasus: 11, trend: -1 },
  { rank: 5, desa: 'Tamansari', kasus: 10, trend: -4 },
]

export function TopStuntingTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-navy-900">Top 5 Desa dengan Kasus Stunting Tertinggi</h3>
        <AlertTriangle className="w-5 h-5 text-red-500" />
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-semibold text-navy-700">Rank</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-navy-700">Desa</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-navy-700">Jumlah Kasus</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-navy-700">Tren</th>
            </tr>
          </thead>
          <tbody>
            {topVillages.map((village) => (
              <motion.tr
                key={village.rank}
                whileHover={{ backgroundColor: '#f9fafb' }}
                className="border-b border-gray-100 transition-colors"
              >
                <td className="py-3 px-4">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-100 text-red-700 font-bold text-sm">
                    {village.rank}
                  </span>
                </td>
                <td className="py-3 px-4 font-medium text-navy-900">{village.desa}</td>
                <td className="py-3 px-4 text-navy-700">{village.kasus} kasus</td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1 text-green-600">
                    <TrendingDown className="w-4 h-4" />
                    <span className="text-sm font-medium">{village.trend}%</span>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}
'use client'

import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const data = [
  { desa: 'Sangkali', balita: 150, stunting: 12 },
  { desa: 'Tamanjaya', balita: 180, stunting: 15 },
  { desa: 'Tamansari', balita: 140, stunting: 10 },
  { desa: 'Sumelap', balita: 160, stunting: 14 },
  { desa: 'Mugarsari', balita: 130, stunting: 11 },
]

export function VillageChart() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
    >
      <h3 className="text-lg font-bold text-navy-900 mb-4">Distribusi per Desa</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="desa" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px'
            }} 
          />
          <Legend />
          <Bar dataKey="balita" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          <Bar dataKey="stunting" fill="#ef4444" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
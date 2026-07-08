'use client'
import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { bulan: 'Jan', balita: 1200, stunting: 95 },
  { bulan: 'Feb', balita: 1210, stunting: 92 },
  { bulan: 'Mar', balita: 1225, stunting: 90 },
  { bulan: 'Apr', balita: 1230, stunting: 88 },
  { bulan: 'Mei', balita: 1240, stunting: 89 },
  { bulan: 'Jun', balita: 1250, stunting: 87 },
]

export function TimelineChart() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
    >
      <h3 className="text-lg font-bold text-navy-900 mb-4">Tren Bulanan CKG</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="bulan" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
          <Area type="monotone" dataKey="balita" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
          <Area type="monotone" dataKey="stunting" stackId="2" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
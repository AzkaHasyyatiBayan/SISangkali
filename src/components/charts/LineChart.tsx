'use client'
import { motion } from 'framer-motion'
import { LineChart as RechartsLine, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

interface LineChartProps {
  data: Record<string, unknown>[]
  dataKeys: string[]
  xAxisKey?: string
}

export function LineChart({ data, dataKeys, xAxisKey = 'name' }: LineChartProps) {
  const colors = ['#1e3a5f', '#3b82f6', '#ef4444']
  
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLine data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey={xAxisKey} stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
          <Legend />
          {dataKeys.map((key, i) => (
            <Line key={key} type="monotone" dataKey={key} stroke={colors[i % colors.length]} strokeWidth={3} dot={{ r: 5 }} />
          ))}
        </RechartsLine>
      </ResponsiveContainer>
    </motion.div>
  )
}
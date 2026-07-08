'use client'
import { motion } from 'framer-motion'
import { BarChart as RechartsBar, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

interface BarChartProps {
  data: Record<string, unknown>[]
  dataKeys: string[]
  xAxisKey?: string
}

export function BarChart({ data, dataKeys, xAxisKey = 'name' }: BarChartProps) {
  const colors = ['#1e3a5f', '#3b82f6', '#ef4444', '#10b981']
  
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBar data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey={xAxisKey} stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
          <Legend />
          {dataKeys.map((key, i) => (
            <Bar key={key} dataKey={key} fill={colors[i % colors.length]} radius={[8, 8, 0, 0]} />
          ))}
        </RechartsBar>
      </ResponsiveContainer>
    </motion.div>
  )
}
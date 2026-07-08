'use client'
import { motion } from 'framer-motion'
import { RadarChart as RechartsRadar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip, ResponsiveContainer } from 'recharts'

interface RadarChartProps {
  data: Record<string, unknown>[]
  dataKey?: string
}

export function RadarChart({ data, dataKey = 'value' }: RadarChartProps) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadar cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis dataKey="subject" stroke="#6b7280" />
          <PolarRadiusAxis stroke="#6b7280" />
          <Radar name="Si Sangkali" dataKey={dataKey} stroke="#1e3a5f" fill="#1e3a5f" fillOpacity={0.4} />
          <Tooltip />
        </RechartsRadar>
      </ResponsiveContainer>
    </motion.div>
  )
}
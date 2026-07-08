'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Activity, Heart, Stethoscope } from 'lucide-react'

const activities = [
  {
    id: 'ckg',
    title: 'CKG',
    description: 'Contribution of Growth',
    icon: Activity,
    href: '/input-data/ckg',
  },
  {
    id: 'prolanis',
    title: 'PROLANIS',
    description: 'Program Pengelolaan Penyakit Kronis',
    icon: Heart,
    href: '/input-data/prolanis',
  },
  {
    id: 'prolinis',
    title: 'PROLINIS',
    description: 'Program Pengelolaan Penyakit Kronis Lanjutan',
    icon: Stethoscope,
    href: '/input-data/prolinis',
  },
]

export function ActivityTabs() {
  const pathname = usePathname()

  return (
    <div className="bg-white rounded-xl shadow-lg p-2 border border-gray-100">
      <div className="flex gap-2">
        {activities.map((activity) => {
          const Icon = activity.icon
          const isActive = pathname === activity.href
          
          return (
            <Link key={activity.id} href={activity.href} className="flex-1">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-navy-900 text-white shadow-lg'
                    : 'text-navy-700 hover:bg-navy-50'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <div className="text-left">
                  <p className="font-semibold text-sm">{activity.title}</p>
                  <p className={`text-xs ${isActive ? 'text-navy-200' : 'text-navy-500'}`}>
                    {activity.description}
                  </p>
                </div>
              </motion.div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
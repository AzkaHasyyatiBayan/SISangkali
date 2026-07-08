'use client'

import { motion } from 'framer-motion'
import { useUIStore } from '../../store/useUIStore'
import { ReactNode } from 'react'

const SIDEBAR_WIDTH = 280
const SIDEBAR_MINIMIZED_WIDTH = 80

interface LayoutWrapperProps {
  children: ReactNode
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const { isSidebarMinimized } = useUIStore()

  return (
    <motion.div
      initial={false}
      animate={{ marginLeft: isSidebarMinimized ? SIDEBAR_MINIMIZED_WIDTH : SIDEBAR_WIDTH }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="min-h-screen flex flex-col"
    >
      {children}
    </motion.div>
  )
}
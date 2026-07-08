'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.2 }}
      className={`bg-white rounded-xl shadow-lg p-6 border border-gray-100 ${
        hover ? 'hover:shadow-xl' : ''
      } transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  )
}
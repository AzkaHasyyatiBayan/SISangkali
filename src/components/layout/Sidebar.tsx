'use client'

import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  FileInput,
  ChevronLeft,
  ChevronRight,
  Activity,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useUIStore } from '../../store/useUIStore'

const SIDEBAR_WIDTH = 280
const SIDEBAR_MINIMIZED_WIDTH = 80

export function Sidebar() {
  const { isSidebarMinimized, toggleSidebar } = useUIStore()
  const pathname = usePathname()

  const menuItems = [
    {
      title: 'Dashboard',
      icon: LayoutDashboard,
      href: '/dashboard',
    },
    {
      title: 'Input Data',
      icon: FileInput,
      href: '/input-data',
    },
  ]

  return (
    <motion.aside
      initial={false}
      animate={{ width: isSidebarMinimized ? SIDEBAR_MINIMIZED_WIDTH : SIDEBAR_WIDTH }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-0 top-0 h-screen bg-navy-900 text-white shadow-2xl z-50 flex flex-col overflow-hidden"
    >
      {/* Header dengan Logo + Minimize Button */}
      <div className="relative flex items-center justify-between p-4 border-b border-navy-700">
        {/* Logo Section */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="shrink-0 w-10 h-10 bg-linear-to-br from-navy-600 to-navy-800 rounded-full flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          
          <AnimatePresence>
            {!isSidebarMinimized && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="min-w-0"
              >
                <h1 className="text-sm font-bold text-white truncate">Si Sangkali</h1>
                <p className="text-xs text-navy-300 truncate">Puskesmas Sangkali</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Minimize Button di Pojok Kanan Atas */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleSidebar}
          className="shrink-0 p-1.5 rounded-lg hover:bg-navy-700 transition-colors group"
          title={isSidebarMinimized ? 'Perbesar sidebar' : 'Perkecil sidebar'}
        >
          {isSidebarMinimized ? (
            <ChevronRight className="w-4 h-4 text-navy-300 group-hover:text-white transition-colors" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-navy-300 group-hover:text-white transition-colors" />
          )}
        </motion.button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
            
            return (
              <li key={item.href}>
                <Link href={item.href}>
                  <motion.div
                    whileHover={{ scale: 1.02, x: 2 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-navy-700 text-white shadow-lg'
                        : 'text-navy-300 hover:bg-navy-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <AnimatePresence>
                      {!isSidebarMinimized && (
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: 'auto' }}
                          exit={{ opacity: 0, width: 0 }}
                          transition={{ duration: 0.2 }}
                          className="font-medium text-sm whitespace-nowrap overflow-hidden"
                        >
                          {item.title}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer Sidebar */}
      <div className="p-3 border-t border-navy-700">
        <AnimatePresence>
          {!isSidebarMinimized && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs text-navy-400 text-center"
            >
              © 2026 Si Sangkali
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  )
}
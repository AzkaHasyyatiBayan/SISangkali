'use client'
import { useEffect, useState } from 'react'
export function useStats() {
  const [stats, setStats] = useState({ totalBalita: 0, stuntingCases: 0 })
  useEffect(() => {
    fetch('/api/stats').then(r => r.json()).then(setStats)
  }, [])
  return stats
}
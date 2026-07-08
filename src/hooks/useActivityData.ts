'use client'
import { useEffect, useState } from 'react'
export function useActivityData(slug: string) {
  const [data, setData] = useState([])
  useEffect(() => {
    fetch(`/api/activities?slug=${slug}`).then(r => r.json()).then(setData)
  }, [slug])
  return data
}
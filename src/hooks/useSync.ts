'use client'
import { useState } from 'react'
import { toast } from 'sonner'

interface SyncResponse {
  success: boolean
  count?: number
  error?: string
  message?: string
}

export function useSync() {
  const [isSyncing, setIsSyncing] = useState(false)

  const triggerSync = async (activity: string, spreadsheetId: string): Promise<SyncResponse> => {
    setIsSyncing(true)
    try {
      const res = await fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ activity, spreadsheetId }),
      })
      const data: SyncResponse = await res.json()
      if (!res.ok) throw new Error(data.error || 'Sync failed')
      toast.success(`${data.count || 0} data berhasil di-sync!`)
      return data
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Gagal sync data'
      toast.error(message)
      throw error
    } finally {
      setIsSyncing(false)
    }
  }

  return { isSyncing, triggerSync }
}
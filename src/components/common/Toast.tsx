'use client'
import { Toaster } from 'sonner'

export function Toast() {
  return (
    <Toaster 
      position="top-right" 
      richColors 
      closeButton
      toastOptions={{
        style: {
          background: '#fff',
          border: '1px solid #e5e7eb',
          borderRadius: '12px',
        }
      }}
    />
  )
}
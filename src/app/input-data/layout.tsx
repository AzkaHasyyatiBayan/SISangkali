'use client'

import { ActivityTabs } from '../../components/input/ActivityTabs'

export default function InputDataLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-navy-900">Input Data Kegiatan</h1>
        <p className="text-navy-600 mt-1">Pilih kegiatan dan metode input data</p>
      </div>
      <ActivityTabs />
      <div className="animate-fade-in">
        {children}
      </div>
    </div>
  )
}
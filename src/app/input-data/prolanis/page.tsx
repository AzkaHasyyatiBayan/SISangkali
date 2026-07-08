'use client'

import { useState } from 'react'
import { InputModeSelector } from '../../../components/input/InputModelSelector'
import { ManualFormProlanis } from '../../../components/input/manual/ManualFormProlanis'
import { FileUploader } from '../../../components/input/upload/FileUpload'
import { SyncConfig } from '../../../components/input/sync/SyncConfig'

export default function ProlanisInputPage() {
  const [mode, setMode] = useState<'manual' | 'upload' | 'sync'>('manual')

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        {/* Header Section */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-navy-900 mb-2">
            PROLANIS (Program Pengelolaan Penyakit Kronis)
          </h2>
          <p className="text-navy-600">
            Input dan monitoring data laboratorium pasien penyakit kronis (Gula Darah, Cholesterol, HbA1c, Ureum, Kreatinin, dll).
          </p>
        </div>
        
        {/* Mode Selector (Manual / Upload / Sync) */}
        <InputModeSelector mode={mode} onModeChange={setMode} />
        
        {/* Dynamic Content based on selected mode */}
        <div className="mt-6">
          {mode === 'manual' && <ManualFormProlanis />}
          {mode === 'upload' && <FileUploader activity="prolanis" />}
          {mode === 'sync' && <SyncConfig activity="prolanis" />}
        </div>
      </div>
    </div>
  )
}
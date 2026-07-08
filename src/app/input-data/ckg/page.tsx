'use client'

import { useState } from 'react'
import { InputModeSelector } from '../../../components/input/InputModelSelector'
import { ManualFormCKG } from '../../../components/input/manual/ManualFormCKG'
import { FileUploader } from '../../../components/input/upload/FileUpload'
import { SyncConfig } from '../../../components/input/sync/SyncConfig'

export default function CKGInputPage() {
  const [mode, setMode] = useState<'manual' | 'upload' | 'sync'>('manual')

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-xl font-bold text-navy-900 mb-4">CKG (Contribution of Growth)</h2>
        <p className="text-navy-600 mb-6">
          Penimbangan dan pengukuran balita untuk deteksi stunting
        </p>
        
        <InputModeSelector mode={mode} onModeChange={setMode} />
        
        <div className="mt-6">
          {mode === 'manual' && <ManualFormCKG />}
          {mode === 'upload' && <FileUploader activity="ckg" />}
          {mode === 'sync' && <SyncConfig activity="ckg" />}
        </div>
      </div>
    </div>
  )
}
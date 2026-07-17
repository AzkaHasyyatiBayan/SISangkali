// src/app/input-data/prolanis/page.tsx
'use client';

import { useState } from 'react';
import { PatientDataAggregator } from '@/components/input/sync/PatientDataAggregator';
import { SyncConfig } from '@/components/input/sync/SyncConfig';
import { SyncConfig as SyncConfigType } from '@/types/patient';

export default function ProlanisInputPage() {
  // Inisialisasi dengan default config
  const [config, setConfig] = useState<SyncConfigType>({
    sheetNames: ['PerawatA', 'PerawatB', 'PerawatC'],
    autoSync: true,
    syncInterval: 5000,
  });

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">
        📊 Input Data Prolanis
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-1">
          <SyncConfig 
            config={config} 
            onConfigChange={setConfig} 
          />
        </div>
        
        <div className="lg:col-span-3">
          <PatientDataAggregator 
            sheetNames={config.sheetNames}
          />
        </div>
      </div>
    </div>
  );
}
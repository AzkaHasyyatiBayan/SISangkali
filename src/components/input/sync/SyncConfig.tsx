// src/components/input/sync/SyncConfig.tsx
'use client';

import { useState, useEffect } from 'react';
import { SyncConfig as SyncConfigType } from '@/types/patient';

interface SyncConfigProps {
  config?: SyncConfigType;
  onConfigChange: (config: SyncConfigType) => void;
}

// Default values
const DEFAULT_CONFIG: SyncConfigType = {
  sheetNames: ['Sheet1', 'Sheet2', 'Sheet3'],
  autoSync: true,
  syncInterval: 5000,
};

export function SyncConfig({ 
  config = DEFAULT_CONFIG,  // ← Default value di parameter
  onConfigChange 
}: SyncConfigProps) {
  const [localConfig, setLocalConfig] = useState<SyncConfigType>(config);

  useEffect(() => {
    if (config) {
      setLocalConfig(config);
    }
  }, [config]);

  const handleChange = (key: keyof SyncConfigType, value: any) => {
    const newConfig = { ...localConfig, [key]: value };
    setLocalConfig(newConfig);
    onConfigChange(newConfig);
  };

  // ... rest of component
}
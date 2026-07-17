'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRealtimeData } from '@/hooks/useRealtimeData';
import { DataTable } from './DataTable';
import { SyncStatus } from './SyncStatus';
import { PatientData } from '@/types/patient';
import { aggregatePatientData } from '@/utils/dataAggregator';

interface PatientDataAggregatorProps {
  sheetNames: string[];
  onDataUpdate?: (data: PatientData[]) => void;
}

type SortField = 'nama' | 'nik' | 'tekananDarah' | 'tinggiBadan' | 'suhu';

export function PatientDataAggregator({ 
  sheetNames, 
  onDataUpdate 
}: PatientDataAggregatorProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<SortField>('nama');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const { data, loading, error, refresh, lastUpdate } = useRealtimeData({
    sheetNames,
    interval: 5000,
  });

  const aggregatedData = useMemo(() => 
    aggregatePatientData(data ?? []), 
    [data]
  );

  useEffect(() => {
    onDataUpdate?.(aggregatedData);
  }, [aggregatedData, onDataUpdate]);

  const filteredAndSortedData = useMemo(() => {
    let result = [...aggregatedData];

    // Filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter((item) =>
        item.nik?.toLowerCase().includes(term) || 
        item.nama?.toLowerCase().includes(term)
      );
    }

    // Sort
    result.sort((a, b) => {
      const aValue = (a as any)[sortBy];
      const bValue = (b as any)[sortBy];

      // Numeric sort
      if (sortBy === 'tinggiBadan' || sortBy === 'suhu') {
        const numA = Number(aValue) || 0;
        const numB = Number(bValue) || 0;
        return sortOrder === 'asc' ? numA - numB : numB - numA;
      }

      // String sort
      const strA = String(aValue ?? '').toLowerCase();
      const strB = String(bValue ?? '').toLowerCase();
      
      return sortOrder === 'asc' 
        ? strA.localeCompare(strB) 
        : strB.localeCompare(strA);
    });

    return result;
  }, [aggregatedData, searchTerm, sortBy, sortOrder]);

  return (
    <div className="space-y-4">
      <SyncStatus 
        isLoading={loading}
        lastUpdate={lastUpdate}
        totalRecords={aggregatedData.length}
        onRefresh={refresh}
      />

      <div className="flex flex-wrap gap-4 items-center bg-white p-4 rounded-lg shadow">
        <div className="flex-1 min-w-[200px]">
          <input
            type="text"
            placeholder="🔍 Cari NIK atau Nama..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortField)}
          className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
        >
          <option value="nama">Sort by Nama</option>
          <option value="nik">Sort by NIK</option>
          <option value="tekananDarah">Sort by Tekanan Darah</option>
          <option value="tinggiBadan">Sort by Tinggi Badan</option>
          <option value="suhu">Sort by Suhu</option>
        </select>

        <button
          onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded">
          ⚠️ {error}
        </div>
      )}

      <DataTable 
        data={filteredAndSortedData} 
        loading={loading}
      />
    </div>
  );
}
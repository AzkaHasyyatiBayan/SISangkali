// app/hooks/useRealtimeData.ts
import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchSheetData } from '@/lib/googleSheets';
import { RawSheetData } from '@/types/patient';

interface UseRealtimeDataProps {
  sheetNames: string[];
  interval?: number;
  enabled?: boolean;
}

export function useRealtimeData({
  sheetNames,
  interval = 5000,
  enabled = true,
}: UseRealtimeDataProps) {
  const [data, setData] = useState<RawSheetData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchData = useCallback(async () => {
    if (!enabled || sheetNames.length === 0) return;

    setLoading(true);
    setError(null);

    try {
      const promises = sheetNames.map(async (sheetName) => {
        const sheetData = await fetchSheetData(sheetName);
        return {
          sheetName,
          data: sheetData,
        };
      });

      const results = await Promise.all(promises);
      setData(results);
      setLastUpdate(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengambil data');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  }, [sheetNames, enabled]);

  // Auto-refresh dengan polling
  useEffect(() => {
    if (!enabled) return;

    // Initial fetch
    fetchData();

    // Setup interval
    if (interval > 0) {
      intervalRef.current = setInterval(fetchData, interval);
    }

    // Cleanup
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [fetchData, interval, enabled]);

  // Manual refresh
  const refresh = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    lastUpdate,
    refresh,
    fetchData,
  };
}
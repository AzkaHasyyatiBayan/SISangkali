import { create } from 'zustand'

interface SyncState {
  isSyncing: boolean
  lastSyncTime: Date | null
  setSyncing: (val: boolean) => void
  setLastSync: (date: Date) => void
}

export const useSyncStore = create<SyncState>((set) => ({
  isSyncing: false,
  lastSyncTime: null,
  setSyncing: (val) => set({ isSyncing: val }),
  setLastSync: (date) => set({ lastSyncTime: date }),
}))
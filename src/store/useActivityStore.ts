import { create } from 'zustand'

interface ActivityState {
  currentActivity: string
  inputMode: 'manual' | 'upload' | 'sync'
  setActivity: (act: string) => void
  setMode: (mode: 'manual' | 'upload' | 'sync') => void
}

export const useActivityStore = create<ActivityState>((set) => ({
  currentActivity: 'ckg',
  inputMode: 'manual',
  setActivity: (act) => set({ currentActivity: act }),
  setMode: (mode) => set({ inputMode: mode }),
}))
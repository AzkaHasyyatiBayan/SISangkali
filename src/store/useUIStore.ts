import { create } from 'zustand'

interface UIState {
  isSidebarMinimized: boolean
  toggleSidebar: () => void
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarMinimized: false,
  toggleSidebar: () => set((state) => ({ isSidebarMinimized: !state.isSidebarMinimized }))
}))
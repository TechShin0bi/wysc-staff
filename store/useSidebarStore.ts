import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SidebarState {
  mobileSidebar: boolean;
  miniSidebar: boolean;
  expandMenu: boolean;
  setMobileSidebar: (value: boolean) => void;
  setMiniSidebar: (value: boolean) => void;
  toggleMiniSidebar: () => void;
  setExpandMenu: (value: boolean) => void;
}

export const useSidebarStore = create<SidebarState>()(
  persist(
    (set) => ({
      mobileSidebar: false,
      miniSidebar: false,
      expandMenu: false,
      setMobileSidebar: (value) => set({ mobileSidebar: value }),
      setMiniSidebar: (value) => set({ miniSidebar: value }),
      toggleMiniSidebar: () => set((state) => ({ miniSidebar: !state.miniSidebar })),
      setExpandMenu: (value) => set({ expandMenu: value }),
    }),
    {
      name: 'sidebar-storage', // name of the item in the storage (must be unique)
    }
  )
);

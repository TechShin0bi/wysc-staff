import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface ThemeSettingState {
  dataLayout: string;
  dataTopBar: string;
  dataTheme: string;
  dataSidebar: string;
  dataSidebarBg: string;
  dataColor: string;
  isRtl: boolean;
  setDataLayout: (value: string) => void;
  setTopBarColor: (value: string) => void;
  setDataTheme: (value: string) => void;
  setDataSidebar: (value: string) => void;
  setDataSidebarBg: (value: string) => void;
  setDataColor: (value: string) => void;
  setRtl: (value: boolean) => void;
  resetAllMode: () => void;
}

const defaultValues = {
  dataLayout: 'default_layout',
  dataTopBar: 'default_topbar_color',
  dataTheme: 'default_data_theme',
  dataSidebar: 'default_data_sidebar',
  dataSidebarBg: 'default_data_sidebar_bg',
  dataColor: 'default_data_color',
  isRtl: false,
};

export const useThemeSettingStore = create<ThemeSettingState>()(
  persist(
    (set) => ({
      ...defaultValues,
      setDataLayout: (value) => set({ dataLayout: value }),
      setTopBarColor: (value) => set({ dataTopBar: value }),
      setDataTheme: (value) => set({ dataTheme: value }),
      setDataSidebar: (value) => set({ dataSidebar: value }),
      setDataSidebarBg: (value) => set({ dataSidebarBg: value }),
      setDataColor: (value) => set({ dataColor: value }),
      setRtl: (value) => set({ isRtl: value }),
      resetAllMode: () => set({ ...defaultValues }),
    }),
    {
      name: 'theme-settings-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        dataLayout: state.dataLayout,
        dataTopBar: state.dataTopBar,
        dataTheme: state.dataTheme,
        dataSidebar: state.dataSidebar,
        dataSidebarBg: state.dataSidebarBg,
        dataColor: state.dataColor,
        isRtl: state.isRtl,
      }),
    }
  )
);

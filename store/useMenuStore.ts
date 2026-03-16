import { create } from 'zustand';

interface MenuState {
  isDrawerVisible: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
}

export const useMenuStore = create<MenuState>((set) => ({
  isDrawerVisible: false,
  openDrawer: () => set({ isDrawerVisible: true }),
  closeDrawer: () => set({ isDrawerVisible: false }),
  toggleDrawer: () => set((state) => ({ isDrawerVisible: !state.isDrawerVisible })),
}));

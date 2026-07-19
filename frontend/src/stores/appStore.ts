import { create } from 'zustand';

type AppState = {
  appName: string;
  appMode: 'GUARDIAN' | 'CHILD';
  activeChildId: string | null;
  enterChildMode: (childId: string) => void;
  returnToGuardianMode: () => void;
};

export const useAppStore = create<AppState>((set) => ({
  appName: '도담',
  appMode: 'GUARDIAN',
  activeChildId: null,
  enterChildMode: (childId) => set({ appMode: 'CHILD', activeChildId: childId }),
  returnToGuardianMode: () => set({ appMode: 'GUARDIAN', activeChildId: null }),
}));

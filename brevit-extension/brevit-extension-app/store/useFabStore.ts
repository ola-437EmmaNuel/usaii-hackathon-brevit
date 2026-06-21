import { create } from 'zustand';

interface FabState {
  isProcessing: boolean;
  setProcessing: (value: boolean) => void;
}

export const useFabStore = create<FabState>((set) => ({
  isProcessing: false,
  setProcessing: (value) => set({ isProcessing: value }),
}));
import { create } from 'zustand';

export type SummaryStatus = 'idle' | 'loading' | 'success' | 'error';

export interface SummaryData {
  tag: string;
  quote: string;
  boldPhrase: string;
  takeaways: string[];
}

interface SummaryState {
  status: SummaryStatus;
  data: SummaryData | null;
  errorMessage: string | null;
  setData: (data: SummaryData) => void;
  setError: (message: string) => void;
  reset: () => void;
}

export const useSummaryStore = create<SummaryState>((set) => ({
  status: 'idle',
  data: null,
  errorMessage: null,
  setData: (data) => set({ status: 'success', data }),
  setError: (message) => set({ status: 'error', errorMessage: message }),
  reset: () => set({ status: 'idle', data: null, errorMessage: null }),
}));
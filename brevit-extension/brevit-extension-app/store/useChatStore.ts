// store/useChatStore.ts
import { create } from 'zustand';

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  text: string;
}

interface ChatState {
  messages: ChatMessage[];
  isAiTyping: boolean;
  addMessage: (message: ChatMessage) => void;
  appendToLastAiMessage: (chunk: string) => void;
  setTyping: (value: boolean) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  isAiTyping: false,
  addMessage: (message) => set((s) => ({ messages: [...s.messages, message] })),
  appendToLastAiMessage: (chunk) =>
    set((s) => {
      const messages = [...s.messages];
      const last = messages[messages.length - 1];
      if (last && last.role === 'ai') {
        messages[messages.length - 1] = { ...last, text: last.text + chunk };
      }
      return { messages };
    }),
  setTyping: (value) => set({ isAiTyping: value }),
}));
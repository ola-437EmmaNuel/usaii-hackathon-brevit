// lib/mockChatStream.ts
import { useChatStore } from '@/store/useChatStore';

const MOCK_REPLY =
  "You can still hold them accountable for direct damages, like if you paid for a service and didn't receive it, but you cannot claim compensation for indirect losses, like business opportunities you missed.";

export function streamMockReply() {
  const { addMessage, appendToLastAiMessage, setTyping } = useChatStore.getState();
  setTyping(true);

  setTimeout(() => {
    addMessage({ id: crypto.randomUUID(), role: 'ai', text: '' });
    setTyping(false);

    const words = MOCK_REPLY.split(' ');
    let i = 0;
    const interval = setInterval(() => {
      appendToLastAiMessage((i === 0 ? '' : ' ') + words[i]);
      i++;
      if (i >= words.length) clearInterval(interval);
    }, 60);
  }, 900);
}
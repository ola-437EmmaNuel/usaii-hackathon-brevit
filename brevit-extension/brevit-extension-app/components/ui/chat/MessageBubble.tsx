// components/chat/MessageBubble.tsx
import { User } from 'lucide-react';
import type { ChatMessage } from '@/store/useChatStore';

export function MessageBubble({ message }: { message: ChatMessage }) {
  if (message.role === 'user') {
    return (
      <div className="flex flex-col items-end">
        <span className="text-xs text-text-muted mb-1 flex items-center gap-1">
          YOU <User className="w-3 h-3" />
        </span>
        <div className="bg-primary text-white rounded-card px-4 py-3 max-w-[85%] text-sm">
          {message.text}
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-start">
      <span className="text-xs text-text-muted mb-1 tracking-wide">CLARITY AI</span>
      <div className="bg-card border border-border rounded-card px-4 py-3 max-w-[85%] text-sm text-text-primary">
        {message.text}
      </div>
    </div>
  );
}
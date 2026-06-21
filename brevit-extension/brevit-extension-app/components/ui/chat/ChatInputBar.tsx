// components/chat/ChatInputBar.tsx
import { useState } from 'react';
import { ArrowUp, Phone } from 'lucide-react';

export function ChatInputBar({ onSend, disabled }: { onSend: (text: string) => void; disabled: boolean }) {
  const [value, setValue] = useState('');

  const submit = () => {
    if (!value.trim() || disabled) return;
    onSend(value.trim());
    setValue('');
  };

  return (
    <div className="flex items-center gap-2 p-3 border-t border-border">
      <button className="w-11 h-11 rounded-button bg-primary flex items-center justify-center shrink-0">
        <Phone className="w-4 h-4 text-white" />
      </button>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        placeholder="Message ClearRead..."
        className="flex-1 h-11 px-4 rounded-button border border-border text-sm outline-none focus:border-primary"
      />
      <button
        onClick={submit}
        disabled={disabled}
        className="w-11 h-11 rounded-pill bg-primary flex items-center justify-center shrink-0 disabled:opacity-40"
      >
        <ArrowUp className="w-4 h-4 text-white" />
      </button>
    </div>
  );
}
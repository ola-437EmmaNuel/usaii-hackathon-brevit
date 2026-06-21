// components/chat/SuggestionChip.tsx
import { Calendar } from 'lucide-react';

export function SuggestionChip({ text, onClick }: { text: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2 rounded-pill border border-border bg-white text-sm text-text-primary"
    >
      <Calendar className="w-4 h-4 text-primary" /> {text}
    </button>
  );
}
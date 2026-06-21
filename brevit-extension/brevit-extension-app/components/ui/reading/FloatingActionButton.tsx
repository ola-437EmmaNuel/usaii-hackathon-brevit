// components/reading/FloatingActionButton.tsx
import { Layers } from 'lucide-react';
import { useFabStore } from '@/store/useFabStore';

export function FloatingActionButton({ onClick }: { onClick: () => void }) {
  const isProcessing = useFabStore((s) => s.isProcessing);

  return (
    <button
      onClick={onClick}
      title="Summarize with ClearRead"
      className="fixed bottom-6 right-6 w-[52px] h-[52px] rounded-pill bg-white border-2 border-primary shadow-fab flex items-center justify-center"
    >
      <Layers className="w-6 h-6 text-primary" />
      {isProcessing && (
        <span className="absolute top-0 right-0 w-2 h-2 rounded-pill bg-error" />
      )}
    </button>
  );
}
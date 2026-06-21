// components/reading/SummaryCard.tsx
import { Bookmark, HelpCircle, X } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useSummaryStore } from '@/store/useSummaryStore';

export function SummaryCard({ onClose }: { onClose: () => void }) {
  const { status, data } = useSummaryStore();
  if (status !== 'success' || !data) return null;

  return (
    <Card className="fixed bottom-24 right-6 w-[420px] z-[200] overflow-hidden">
      <div className="h-1 bg-primary w-3/5" />
      <div className="p-4 flex items-center justify-between border-b border-border">
        <span className="font-semibold text-text-primary">✦ Plain Summary</span>
        <span className="px-3 py-1 rounded-pill bg-primary/10 text-primary text-xs">
          {data.tag}
        </span>
      </div>
      <div className="p-4 border-l-4 border-primary ml-4">
        <p className="text-sm text-text-primary">
          {data.quote} <span className="font-bold">{data.boldPhrase}</span>.
        </p>
      </div>
      <div className="mx-4 mb-4 p-3 rounded-card bg-primary/5">
        <p className="text-xs font-medium text-text-muted tracking-wide mb-2">KEY TAKEAWAYS</p>
        {data.takeaways.map((t) => (
          <div key={t} className="flex items-start gap-2 text-sm py-1">
            <span className="text-primary">✓</span>
            <span>{t}</span>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-border flex items-center justify-between">
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-1">
            <HelpCircle className="w-4 h-4" /> Ask Question
          </Button>
          <Button variant="ghost" className="px-3">
            <Bookmark className="w-4 h-4" />
          </Button>
        </div>
        <Button onClick={onClose} className="flex items-center gap-1">
          Got it <X className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
}
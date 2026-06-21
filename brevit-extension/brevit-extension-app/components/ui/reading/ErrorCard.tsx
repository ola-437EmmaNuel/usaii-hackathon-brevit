// components/reading/ErrorCard.tsx
import { AlertTriangle, RotateCw } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useSummaryStore } from '@/store/useSummaryStore';

export function ErrorCard({ onRetry }: { onRetry: () => void }) {
  const { status, errorMessage } = useSummaryStore();
  if (status !== 'error') return null;

  return (
    <Card className="fixed bottom-24 right-6 w-[360px] z-[200] p-6 text-center">
      <div className="w-14 h-14 mx-auto mb-4 rounded-card bg-error-surface flex items-center justify-center">
        <AlertTriangle className="w-7 h-7 text-error" />
      </div>
      <h3 className="font-semibold text-text-primary mb-2">Couldn't Read This Page</h3>
      <p className="text-sm text-text-muted mb-4">
        {errorMessage ??
          "The text on this page is formatted in a way our AI can't process yet. Try highlighting a specific section instead."}
      </p>
      <Button onClick={onRetry} className="w-full flex items-center justify-center gap-2 mb-2">
        <RotateCw className="w-4 h-4" /> Try Again
      </Button>
      <Button variant="outline" className="w-full">
        Report Issue
      </Button>
    </Card>
  );
}
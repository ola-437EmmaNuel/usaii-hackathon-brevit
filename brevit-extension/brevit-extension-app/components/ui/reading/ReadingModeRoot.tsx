import { useFabStore } from '@/store/useFabStore';
import { useSummaryStore } from '@/store/useSummaryStore';
import { FloatingActionButton } from './FloatingActionButton';
import { PageDimOverlay } from './PageDimOverlay';
import { SummaryCard } from './SummaryCard';
import { ErrorCard } from './ErrorCard';


// MOCK — replaced by the real backend call in Lab 10
function fetchMockSummary() {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      useSummaryStore.getState().setData({
        tag: 'Legal',
        quote: 'If you break the rules or misuse the service, and the company gets sued because of it,',
        boldPhrase: 'you are responsible for paying their legal costs and any damages',
        takeaways: ['Covers court costs and lawyer fees.', 'Protects employees and partners too.'],
      });
      resolve();
    }, 1500);
  });
}

export function ReadingModeRoot() {
  const { isProcessing, setProcessing } = useFabStore();

  const runSummarize = async () => {
    setProcessing(true);
    try {
      await fetchMockSummary();
    } catch {
      useSummaryStore.getState().setError(
        "The text on this page is formatted in a way our AI can't process yet. Try highlighting a specific section instead."
      );
    }
    setProcessing(false);
  };

  const handleFabClick = () => {
    if (isProcessing) return;
    useSummaryStore.getState().reset();
    runSummarize();
  };

  return (
    <>
      <PageDimOverlay active={isProcessing} />
      <FloatingActionButton onClick={handleFabClick} />
      <SummaryCard onClose={() => useSummaryStore.getState().reset()} />
      <ErrorCard onRetry={runSummarize} />
    </>
  );
}



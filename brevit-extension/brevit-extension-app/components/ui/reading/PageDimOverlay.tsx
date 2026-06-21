// components/reading/PageDimOverlay.tsx
export function PageDimOverlay({ active }: { active: boolean }) {
  if (!active) return null;
  return <div className="fixed inset-0 bg-surface/60 pointer-events-none z-[100]" />;
}
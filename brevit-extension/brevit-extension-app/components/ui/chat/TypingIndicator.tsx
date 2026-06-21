// components/chat/TypingIndicator.tsx
export function TypingIndicator() {
  return (
    <div className="flex flex-col items-start">
      <span className="text-xs text-text-muted mb-1 tracking-wide">CLARITY AI</span>
      <div className="bg-card border border-border rounded-card px-4 py-3 flex gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2 h-2 rounded-pill bg-primary animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
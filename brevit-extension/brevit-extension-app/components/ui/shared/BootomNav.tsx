// components/shared/BottomNav.tsx
import { BookOpen, MessageSquare, History, User } from 'lucide-react';

const items = [
  { icon: BookOpen, label: 'Read' },
  { icon: MessageSquare, label: 'Chat' },
  { icon: History, label: 'History' },
  { icon: User, label: 'Profile' },
];

export function BottomNav({ active }: { active: string }) {
  return (
    <div className="flex border-t border-border">
      {items.map(({ icon: Icon, label }) => (
        <div
          key={label}
          className={`flex-1 flex flex-col items-center py-2 text-xs gap-1 ${
            label === active ? 'text-primary' : 'text-text-muted'
          }`}
        >
          <Icon className="w-5 h-5" />
          {label}
        </div>
      ))}
    </div>
  );
}
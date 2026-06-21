import { HTMLAttributes } from 'react';

export function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`bg-card rounded-card shadow-card border border-border ${className}`}
      {...props}
    />
  );
}
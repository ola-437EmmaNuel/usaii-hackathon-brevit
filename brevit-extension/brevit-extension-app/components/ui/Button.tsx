import { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'outline' | 'ghost';

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  const base = 'h-11 px-4 rounded-button text-sm font-medium transition-colors';
  const variants: Record<Variant, string> = {
    primary: 'bg-primary text-white hover:bg-primary-dark',
    outline: 'bg-white border border-primary text-primary hover:bg-surface',
    ghost: 'bg-transparent text-primary hover:bg-surface',
  };
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
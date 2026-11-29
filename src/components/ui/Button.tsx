import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-white hover:bg-brand-hover dark:bg-brand-light dark:text-space dark:hover:bg-sky-300 shadow-sm',
  secondary:
    'border border-slate-300 bg-surface-card text-ink hover:border-brand hover:text-brand dark:border-slate-700 dark:bg-space-card dark:text-starlight dark:hover:border-brand-light dark:hover:text-brand-light',
  ghost:
    'text-ink-muted hover:bg-slate-200/70 hover:text-ink dark:text-starlight-muted dark:hover:bg-slate-800 dark:hover:text-starlight',
};

export function Button({
  variant = 'primary',
  className,
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-95 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface dark:focus-visible:ring-brand-light dark:focus-visible:ring-offset-space disabled:cursor-not-allowed disabled:opacity-50',
        VARIANT_CLASSES[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
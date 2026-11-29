import { Orbit } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t-2 border-slate-300 bg-surface-card dark:border-slate-800 dark:bg-space-card">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex items-center gap-2 font-display text-sm font-bold text-ink dark:text-starlight">
          <Orbit className="size-4 text-brand-hover dark:text-brand-light" aria-hidden="true" />
          <span>Space Explorer · Misión M5 (Tailwind CSS v4)</span>
        </div>
        <p className="text-xs text-ink-muted dark:text-starlight-muted">
          Datos procedentes de NASA JPL Horizons y NASA Exoplanet Archive · U-tad Web Development I
        </p>
      </div>
    </footer>
  );
}
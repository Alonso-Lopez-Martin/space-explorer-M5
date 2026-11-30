import { useState } from 'react';
import { ArrowLeft, Menu, Moon, Sun, X } from 'lucide-react';
import type { ActiveView } from './ModulesGrid';
import { cn } from '../../utils/cn';

interface NavbarProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { view: ActiveView; label: string }[] = [
  { view: 'home', label: 'Inicio' },
  { view: 'solar', label: 'Sistema Solar 3D' },
  { view: 'exo', label: 'Exoplanetas' },
  { view: 'citizen', label: 'Ciencia Ciudadana' },
];

export function Navbar({ activeView, onSelectView, isDark, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigate = (view: ActiveView) => {
    onSelectView(view);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-border-strong bg-surface/90 backdrop-blur-md">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          className="group flex cursor-pointer items-center gap-2.5 rounded-lg font-display text-lg font-bold tracking-tight text-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-brand text-white dark:text-space">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5 transition-transform duration-500 group-hover:rotate-12"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4.5" fill="currentColor" fillOpacity="0.25" />
              <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(-28 12 12)" />
              <circle cx="18.5" cy="7.5" r="1.3" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <span>Space Explorer</span>
        </button>

        <ul className="hidden items-center gap-2 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.view;
            return (
              <li key={item.view}>
                <button
                  type="button"
                  onClick={() => handleNavigate(item.view)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative cursor-pointer rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand',
                    isActive
                      ? 'bg-brand/15 text-brand after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-brand'
                      : 'text-ink-muted hover:bg-surface-subtle hover:text-ink'
                  )}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          {activeView !== 'home' && (
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="hidden min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-border-strong bg-surface-card px-3 text-xs font-semibold text-ink hover:border-brand hover:text-brand sm:inline-flex"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Volver
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="flex size-11 cursor-pointer items-center justify-center rounded-lg border border-border-strong bg-surface-card text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
          >
            {isDark ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="flex size-11 cursor-pointer items-center justify-center rounded-lg border border-border-strong bg-surface-card text-ink md:hidden focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-border bg-surface-card px-4 py-3 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.view;
              return (
                <li key={item.view}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(item.view)}
                    className={cn(
                      'w-full cursor-pointer rounded-lg px-3 py-2.5 text-left text-base font-medium',
                      isActive
                        ? 'bg-brand/15 text-brand'
                        : 'text-ink hover:bg-surface-subtle'
                    )}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
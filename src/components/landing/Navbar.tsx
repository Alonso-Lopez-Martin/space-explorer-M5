import { useState } from 'react';
import { ArrowLeft, Menu, Moon, Orbit, Sun, X } from 'lucide-react';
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
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-surface/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-space/85">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Logo -> vuelve al inicio */}
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          className="flex cursor-pointer items-center gap-2.5 rounded-lg font-display text-lg font-bold tracking-tight text-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand dark:text-starlight"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-brand text-white dark:bg-brand-light dark:text-space">
            <Orbit className="size-5" aria-hidden="true" />
          </span>
          <span>Space Explorer</span>
        </button>

        {/* Enlaces escritorio */}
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
                    'cursor-pointer rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand',
                    isActive
                      ? 'bg-brand/15 text-brand-hover dark:bg-brand-light/15 dark:text-brand-light'
                      : 'text-ink-muted hover:bg-slate-200/70 hover:text-ink dark:text-starlight-muted dark:hover:bg-slate-800 dark:hover:text-starlight'
                  )}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Acciones derecha */}
        <div className="flex items-center gap-2">
          {activeView !== 'home' && (
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="hidden min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-surface-card px-3 text-xs font-semibold text-ink hover:border-brand hover:text-brand sm:inline-flex dark:border-slate-700 dark:bg-space-card dark:text-starlight dark:hover:border-brand-light dark:hover:text-brand-light"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Volver
            </button>
          )}

          {/* Botón Sol / Luna */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="flex size-11 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-surface-card text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand dark:border-slate-700 dark:bg-space-card dark:text-starlight dark:hover:border-brand-light dark:hover:text-brand-light"
          >
            {isDark ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
          </button>

          {/* Menú hamburguesa móvil */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="flex size-11 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-surface-card text-ink md:hidden focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand dark:border-slate-700 dark:bg-space-card dark:text-starlight"
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Menú desplegable móvil */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-surface-card px-4 py-3 md:hidden dark:border-slate-800 dark:bg-space-card">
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
                        ? 'bg-brand/15 text-brand-hover dark:bg-brand-light/15 dark:text-brand-light'
                        : 'text-ink hover:bg-slate-100 dark:text-starlight dark:hover:bg-slate-800'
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
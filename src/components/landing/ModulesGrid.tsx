import { ArrowUpRight, Camera, Compass, Orbit } from 'lucide-react';

export type ActiveView = 'home' | 'solar' | 'exo' | 'citizen' | 'subscribe';

interface ModulesGridProps {
  onSelectView: (view: 'solar' | 'exo' | 'citizen') => void;
}

const MODULES = [
  {
    id: 'solar' as const,
    title: 'Simulador del Sistema Solar',
    badge: 'NASA JPL Horizons',
    cta: 'Iniciar simulación',
    description:
      'Mapa interactivo 3D en tiempo real conectado a la API de NASA JPL Horizons. Explora planetas, órbitas y satélites.',
    image: '/Hello_World.jpg',
    alt: 'La Tierra vista desde el espacio para el Simulador del Sistema Solar',
    icon: Orbit,
  },
  {
    id: 'exo' as const,
    title: 'Explorador de Exoplanetas',
    badge: 'NASA TAP Archive',
    cta: 'Abrir buscador',
    description:
      'Consulta el archivo astrofísico de la NASA para analizar telemetría, habitabilidad y clasificación de otros mundos.',
    image: '/Galaxy.jpg',
    alt: 'Galaxia espiral profunda para el Explorador de Exoplanetas',
    icon: Compass,
  },
  {
    id: 'citizen' as const,
    title: 'Red de Astrofotografía Ciudadana',
    badge: 'Zod + TanStack Query',
    cta: 'Subir y explorar fotos',
    description:
      'Envía tus capturas de eventos astronómicos validadas con Zod y explora la galería de la comunidad sincronizada en caché.',
    image: '/Telescopio.jpg',
    alt: 'Observador con telescopio bajo la Vía Láctea para Ciencia Ciudadana',
    icon: Camera,
  },
];

export function ModulesGrid({ onSelectView }: ModulesGridProps) {
  return (
    <section id="modulos" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-hover dark:text-brand-light">
          Módulos interactivos
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl dark:text-starlight">
          Selecciona un módulo para comenzar la misión
        </h2>
        <p className="mt-3 text-base text-ink-muted dark:text-starlight-muted">
          Acceso libre y gratuito a las tres herramientas científicas de Space Explorer.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MODULES.map((mod) => {
          const Icon = mod.icon;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => onSelectView(mod.id)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-panel border border-slate-400/60 bg-surface-card text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface dark:border-slate-800 dark:bg-space-card dark:shadow-none dark:hover:border-brand-light dark:focus-visible:ring-brand-light dark:focus-visible:ring-offset-space"
            >
              <div className="relative h-52 w-full overflow-hidden bg-space">
                <img
                  src={mod.image}
                  alt={mod.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-space/85 px-3 py-1 text-xs font-semibold text-brand-light backdrop-blur-xs">
                  {mod.badge}
                </span>
                <span className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-lg border border-brand-light/50 bg-space/85 text-brand-light backdrop-blur-xs">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-ink group-hover:text-brand dark:text-starlight dark:group-hover:text-brand-light">
                  {mod.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted dark:text-starlight-muted">
                  {mod.description}
                </p>

                <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-brand-hover dark:text-brand-light">
                  <span>{mod.cta}</span>
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
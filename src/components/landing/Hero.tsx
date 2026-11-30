import { ArrowRight, Bell, Compass } from 'lucide-react';
import { Button } from '../ui/Button';

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b-2 border-border-strong">
      {/* Resplandor atmosférico sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-72 bg-radial from-brand/15 via-transparent to-transparent blur-2xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-section sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="motion-safe:animate-fade-up flex flex-col items-start gap-6 lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/35 bg-surface-card/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
            <Compass className="size-3.5" aria-hidden="true" />
            Ciencia Abierta · Exploración Espacial
          </span>

          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Explora y comprende el universo desde{' '}
            <span className="bg-linear-to-r from-brand to-cyan-500 bg-clip-text text-transparent dark:from-brand-light dark:to-cyan-300">
              múltiples perspectivas
            </span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Desde las órbitas en tiempo real de nuestro Sistema Solar hasta el descubrimiento de
            exoplanetas lejanos y la observación directa del cielo nocturno. Conocimiento científico
            libre y gratuito conectado a datos reales de la NASA.
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href="#modulos" className="w-full sm:w-auto">
              <Button variant="primary" className="w-full sm:w-auto">
                Explorar los 3 módulos
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </a>
            <a href="#suscripcion" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full sm:w-auto">
                <Bell className="size-4" aria-hidden="true" />
                Suscribirme a descubrimientos
              </Button>
            </a>
          </div>
        </div>

        <div className="motion-safe:animate-fade-up lg:col-span-5">
          <div className="overflow-hidden rounded-panel border border-border-strong bg-surface-card shadow-xl">
            <div className="relative aspect-4/3 w-full overflow-hidden bg-space">
              <img
                src="/Hello_World.jpg"
                alt="La Tierra vista desde el espacio profundo"
                className="size-full object-cover"
              />

              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-space/95 via-space/50 to-transparent p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-brand-light">
                  PORTAL DE EXPLORACIÓN · ACCESO LIBRE
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Sistema Solar 3D · Archivo de Exoplanetas · Red de Astrofotografía
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
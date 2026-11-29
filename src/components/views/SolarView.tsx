import { Orbit } from 'lucide-react';
import { SolarSystemMap } from '../solar/SolarSystemMap';

export function SolarView() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="mb-5">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-hover dark:text-brand-light">
          <Orbit className="size-3.5" aria-hidden="true" />
          Mapa Interactivo 3D · NASA JPL Horizons
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl dark:text-starlight">
          Nuestro Sistema Solar en Tiempo Real
        </h1>
      </header>

      <section aria-label="Mapa interactivo del Sistema Solar 3D">
        <SolarSystemMap />
      </section>
    </div>
  );
}
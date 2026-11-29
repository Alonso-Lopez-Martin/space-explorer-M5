import { Camera, Globe2, Telescope, Users } from 'lucide-react';
import { CitizenSciencePortal } from '../citizen/CitizenSciencePortal';

export function CitizenView() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Introducción divulgativa inspirada en Ciencia Ciudadana de la NASA */}
      <section className="mb-10 rounded-panel border border-slate-200 bg-surface-card p-6 sm:p-8 dark:border-slate-800 dark:bg-space-card">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-hover dark:bg-brand-light/15 dark:text-brand-light">
          <Users className="size-3.5" aria-hidden="true" />
          Ciencia Ciudadana Abierta
        </span>

        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl dark:text-starlight">
          Cómo hacer ciencia ciudadana desde tu propio cielo
        </h1>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Bloque 1: Qué es la ciencia ciudadana y cómo colaborar */}
          <div className="rounded-xl border border-slate-200 bg-surface p-5 dark:border-slate-800 dark:bg-space/60">
            <div className="flex items-center gap-2 text-brand-hover dark:text-brand-light">
              <Globe2 className="size-5" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-ink dark:text-starlight">
                ¿Qué es la ciencia ciudadana y cómo puedes colaborar?
              </h2>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted dark:text-starlight-muted">
              La ciencia ciudadana es la colaboración directa entre el público general y los equipos
              científicos profesionales. En astronomía, el cielo es demasiado inmenso para que los
              grandes observatorios lo vigilen todo a la vez: millones de ojos repartidos por todo el
              planeta permiten detectar cometas, lluvias de meteoros, auroras o cambios atmosféricos
              en planetas que pasarían desapercibidos. Para colaborar no necesitas un título
              universitario ni un telescopio profesional; basta con rigor al anotar cuándo, dónde y
              con qué equipo realizaste tu observación.
            </p>
          </div>

          {/* Bloque 2: De qué trata esta página dentro de ese contexto */}
          <div className="rounded-xl border border-slate-200 bg-surface p-5 dark:border-slate-800 dark:bg-space/60">
            <div className="flex items-center gap-2 text-brand-hover dark:text-brand-light">
              <Telescope className="size-5" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-ink dark:text-starlight">
                Qué aporta este portal de Space Explorer
              </h2>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted dark:text-starlight-muted">
              Esta sección funciona como un <strong>archivo abierto de astrofotografía ciudadana</strong>.
              A través del formulario inferior puedes registrar tus capturas del Sistema Solar, cielo
              profundo o fenómenos atmosféricos indicando telemetría real (tiempo de exposición,
              calidad del cielo en escala Bortle y equipo óptico). Cada envío se valida
              automáticamente para garantizar coherencia física antes de sumarse a la galería
              pública, manteniendo siempre privados tu correo electrónico y teléfono.
            </p>
          </div>
        </div>

        <p className="mt-5 flex items-center gap-2 text-xs font-medium text-ink-muted dark:text-starlight-muted">
          <Camera className="size-4 text-brand-hover dark:text-brand-light" aria-hidden="true" />
          Rellena el siguiente formulario para publicar tu observación en el archivo comunitario.
        </p>
      </section>

      {/* Protagonista principal: Formulario + Galería */}
      <CitizenSciencePortal />
    </div>
  );
}
import { Compass, Eye, Layers, Radio, Sparkles, Telescope } from 'lucide-react';
import { ExoplanetExplorer } from '../ExoplanetExplorer';

const DETECTION_METHODS = [
  {
    number: '01',
    icon: Eye,
    title: 'Método de Tránsito (Fotometría)',
    stat: 'Más del 75% de los exoplanetas conocidos',
    measures: 'Radio del planeta, periodo orbital y composición atmosférica',
    mission: 'Telescopios Kepler y TESS de la NASA',
    explanation:
      'Cuando la órbita de un exoplaneta está alineada con nuestra línea de visión, el planeta cruza periódicamente por delante de su estrella como un mini-eclipse. Aunque no podamos ver el planeta directamente, los fotómetros espaciales miden una caída diminuta pero repetitiva en el brillo estelar (a veces menor al 0,01%).',
    extraDetail:
      'Cuanto más profunda es la caída de luz, mayor es el radio del planeta. Además, durante el tránsito una pequeña fracción de la luz estelar atraviesa la atmósfera del planeta, permitiendo al telescopio James Webb analizar qué gases contiene (agua, metano o CO₂).',
    image: '/Transito.jpg',
    alt: 'Planeta iluminado frente al espacio ilustrando el método de tránsito',
  },
  {
    number: '02',
    icon: Radio,
    title: 'Velocidad Radial (Efecto Doppler)',
    stat: 'El método que descubrió 51 Pegasi b (Premio Nobel)',
    measures: 'Masa mínima del planeta y excentricidad orbital',
    mission: 'Espectrógrafos HARPS (ESO) y Keck (Hawái)',
    explanation:
      'Un planeta no gira alrededor de una estrella inmóvil: ambos orbitan en torno a su centro de masas común. La gravedad del planeta tira suavemente de la estrella haciendo que se acerque y se aleje de nosotros en un bamboleo rítmico.',
    extraDetail:
      'Al acercarse, la luz de la estrella se desplaza ligeramente hacia el azul; al alejarse, hacia el rojo (efecto Doppler). Cuanto mayor es ese desplazamiento espectral, mayor es la masa del planeta oculto.',
    image: '/Velocidad_Radial.jpg',
    alt: 'Gigante gaseoso ilustrando el tirón gravitatorio sobre su estrella',
  },
  {
    number: '03',
    icon: Telescope,
    title: 'Imagen Directa con Coronógrafos',
    stat: 'Mundos gigantes, jóvenes y alejados de su estrella',
    measures: 'Luminosidad térmica, temperatura real y espectro directo',
    mission: 'James Webb (JWST), VLT y futuro telescopio Roman',
    explanation:
      'Fotografiar un exoplaneta es como intentar ver una luciérnaga junto a un faro a miles de kilómetros de distancia. Para lograrlo, los astrónomos instalan coronógrafos: máscaras ópticas de precisión que bloquean la luz cegadora de la estrella central.',
    extraDetail:
      'Al observar en infrarrojo, donde el contraste entre estrella y planeta es menos extremo, los planetas recién formados todavía brillan con el calor de su nacimiento y aparecen como puntos luminosos reales orbitando en secuencias de varios años.',
    image: '/Coronografos.jpg',
    alt: 'Observación directa de la atmósfera de un planeta gigante',
  },
  {
    number: '04',
    icon: Sparkles,
    title: 'Microlente Gravitacional',
    stat: 'Capaz de detectar planetas errantes y a miles de años luz',
    measures: 'Masa del planeta incluso en regiones remotas de la galaxia',
    mission: 'Proyectos OGLE, MOA y futuro telescopio Nancy Grace Roman',
    explanation:
      'Según la relatividad general de Einstein, la masa curva el espacio-tiempo. Cuando una estrella con planetas pasa exactamente por delante de otra estrella lejana de fondo, su gravedad actúa como una lupa natural que amplifica temporalmente la luz de la estrella trasera.',
    extraDetail:
      'Si la estrella lente tiene un planeta, este añade un pequeño pico extra muy característico en la curva de brillo. Es el único método capaz de encontrar planetas helados muy lejanos o incluso planetas errantes que flotan sin estrella por la Vía Láctea.',
    image: '/Lente_Gravitatoria.jpg',
    alt: 'Campo estelar profundo de la Vía Láctea ilustrando la microlente gravitacional',
  },
] as const;

export function ExoView() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-hover dark:text-brand-light">
          <Compass className="size-3.5" aria-hidden="true" />
          NASA Exoplanet Archive · Consulta en Directo
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl dark:text-starlight">
          Buscador de Exoplanetas
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base dark:text-starlight-muted">
          Busca cualquier mundo confirmado fuera de nuestro Sistema Solar (ej. Kepler-22 b,
          TRAPPIST-1 e o 55 Cancri e) para analizar su densidad, temperatura y habitabilidad.
        </p>
      </header>

      <section aria-label="Buscador interactivo de exoplanetas" className="mb-16">
        <ExoplanetExplorer />
      </section>

      <section
        aria-label="Cómo se descubren los exoplanetas"
        className="border-t-2 border-slate-300 pt-14 dark:border-slate-800"
      >
        <div className="mb-10 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-hover dark:text-brand-light">
            Astrofísica Observacional
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl dark:text-starlight">
            ¿Cómo descubren los astrónomos nuevos exoplanetas?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted dark:text-starlight-muted">
            Los planetas que orbitan otras estrellas no emiten luz visible propia y quedan ocultos
            por el resplandor de sus soles, miles de millones de veces más brillantes. Por eso la
            astronomía moderna no busca verlos directamente, sino medir los efectos sutiles que
            provocan en la luz y el movimiento de su estrella anfitriona.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {DETECTION_METHODS.map((method, index) => {
            const Icon = method.icon;
            const isReversed = index % 2 === 1;
            return (
              <article
                key={method.number}
                className="grid grid-cols-1 overflow-hidden rounded-panel border border-slate-300 bg-surface-card shadow-xs lg:grid-cols-12 dark:border-slate-800 dark:bg-space-card"
              >
                <div
                  className={`relative flex min-h-64 items-center justify-center bg-space px-4 pt-12 pb-14 lg:col-span-5 ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={method.image}
                    alt={method.alt}
                    loading="lazy"
                    className="max-h-72 w-full object-contain"
                  />
                  <span className="absolute top-3 left-4 rounded-full bg-space/90 px-3 py-1 font-mono text-xs font-bold text-brand-light">
                    MÉTODO {method.number}
                  </span>
                  <span className="absolute right-4 bottom-3 left-4 rounded-lg bg-space-card/90 px-3 py-1.5 text-center text-xs font-medium text-white">
                    {method.stat}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-lg bg-brand/10 text-brand-hover dark:bg-brand-light/15 dark:text-brand-light">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-2xl font-bold text-ink dark:text-starlight">
                        {method.title}
                      </h3>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-ink sm:text-base dark:text-starlight/90">
                      {method.explanation}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base dark:text-starlight/90">
                      {method.extraDetail}
                    </p>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-300 pt-5 sm:grid-cols-2 dark:border-slate-800">
                    <div className="rounded-lg bg-surface p-3 dark:bg-space/60">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-hover dark:text-brand-light">
                        Qué permite medir
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-ink dark:text-starlight">
                        {method.measures}
                      </dd>
                    </div>
                    <div className="rounded-lg bg-surface p-3 dark:bg-space/60">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-hover dark:text-brand-light">
                        Misiones e instrumentos clave
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-ink dark:text-starlight">
                        {method.mission}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex items-start gap-4 rounded-panel border border-brand/30 bg-brand/5 p-6 dark:border-brand-light/30 dark:bg-brand-light/5">
          <Layers className="mt-0.5 size-6 shrink-0 text-brand-hover dark:text-brand-light" aria-hidden="true" />
          <div>
            <h3 className="font-display text-lg font-bold text-ink dark:text-starlight">
              ¿Por qué el buscador superior puede decirnos si un exoplaneta es rocoso o gaseoso?
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink sm:text-base dark:text-starlight/90">
              Cuando un mismo exoplaneta se estudia combinando el <strong>tránsito</strong> (que nos
              da su radio y volumen) y la <strong>velocidad radial</strong> (que nos da su masa),
              podemos calcular su <strong>densidad media</strong>. Con la densidad y la temperatura
              de equilibrio, el clasificador de Space Explorer estima si se trata de un mundo rocoso
              similar a la Tierra, un planeta oceánico o un gigante gaseoso como Júpiter.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
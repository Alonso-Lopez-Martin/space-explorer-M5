import { Calendar, Sparkles } from 'lucide-react';

const DISCOVERIES = [
  {
    category: 'Lunas',
    date: 'Nov 2026',
    title: 'Nuevos indicios de actividad hidrotermal bajo la corteza de Encélado',
    summary:
      'El análisis espectral de los géiseres del polo sur refuerza la presencia de compuestos orgánicos complejos en su océano subterráneo.',
    image: '/Encelado.jpg',
    alt: 'Saturno y su sistema de anillos y lunas heladas',
  },
  {
    category: 'Exoplanetas',
    date: 'Oct 2026',
    title: 'Confirmado un planeta templado en la zona habitable de una enana roja cercana',
    summary:
      'Detectado mediante el método de tránsito, orbita a 42 años luz y se convierte en objetivo prioritario para estudiar su atmósfera.',
    image: '/Exploneta_Rojo.jpg',
    alt: 'Representación de un mundo oceánico extrasolar',
  },
  {
    category: 'Espacio Profundo',
    date: 'Oct 2026',
    title: 'Cartografiada una guardería estelar a 1.500 años luz con detalle infrarrojo',
    summary:
      'Las nuevas observaciones revelan discos protoplanetarios en formación que ayudan a entender cómo nació nuestro propio Sistema Solar.',
    image: '/Guarderia_Estelar.jpg',
    alt: 'Galaxia espiral captada en espacio profundo',
  },
  {
    category: 'Planetas',
    date: 'Sep 2026',
    title: 'Cambios estacionales inesperados en las tormentas polares de Júpiter',
    summary:
      'Los datos combinados de telescopios terrestres y aficionados muestran la reorganización de los ciclones circumpolares jovianos.',
    image: '/Tormentas_Jupiter.jpg',
    alt: 'Bandas atmosféricas y tormentas de Júpiter',
  },
] as const;

export function SpaceNewsSection() {
  return (
    <section
      id="noticias"
      className="border-y-2 border-slate-400/50 bg-slate-200/60 py-16 lg:py-20 dark:border-slate-800/80 dark:bg-space-card/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-hover dark:text-brand-light">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Actualidad Científica
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl dark:text-starlight">
            Últimos descubrimientos en el cosmos
          </h2>
          <p className="mt-2 text-base text-ink-muted dark:text-starlight-muted">
            Hallazgos recientes sobre lunas, planetas, nuevos exoplanetas y regiones del espacio
            profundo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {DISCOVERIES.map((news) => (
            <article
              key={news.title}
              className="flex flex-col overflow-hidden rounded-panel border border-slate-400/60 bg-surface-card shadow-sm transition-colors hover:border-brand dark:border-slate-800 dark:bg-space-card dark:shadow-none dark:hover:border-brand-light"
            >
              <div className="relative h-40 w-full overflow-hidden bg-space">
                <img
                  src={news.image}
                  alt={news.alt}
                  loading="lazy"
                  className="size-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-space/85 px-2.5 py-0.5 text-[11px] font-semibold text-brand-light">
                  {news.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-base font-bold leading-snug text-ink dark:text-starlight">
                  {news.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted dark:text-starlight-muted">
                  {news.summary}
                </p>
                <p className="mt-4 flex items-center gap-1.5 border-t border-slate-300 pt-3 font-mono text-xs text-ink-muted dark:border-slate-800 dark:text-starlight-muted">
                  <Calendar className="size-3.5" aria-hidden="true" />
                  {news.date}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
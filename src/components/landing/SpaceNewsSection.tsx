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
  const [featuredNews, ...secondaryNews] = DISCOVERIES;

  return (
    <section
      id="noticias"
      className="border-y-2 border-border-strong bg-surface-subtle py-section"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Actualidad Científica
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Últimos descubrimientos en el cosmos
          </h2>
          <p className="mt-2 text-base text-ink-muted">
            Hallazgos recientes sobre lunas, planetas, nuevos exoplanetas y regiones del espacio
            profundo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Noticia principal destacada */}
          <article className="flex flex-col overflow-hidden rounded-panel border border-border-strong bg-surface-card shadow-sm transition-colors hover:border-brand lg:col-span-6">
            <div className="relative h-64 w-full overflow-hidden bg-space sm:h-72">
              <img
                src={featuredNews.image}
                alt={featuredNews.alt}
                loading="lazy"
                className="size-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-full bg-space/90 px-3 py-1 text-xs font-semibold text-brand-light">
                Destacado · {featuredNews.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
                {featuredNews.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted sm:text-base">
                {featuredNews.summary}
              </p>
              <p className="mt-6 flex items-center gap-1.5 border-t border-border pt-4 font-mono text-xs text-ink-muted">
                <Calendar className="size-3.5" aria-hidden="true" />
                {featuredNews.date}
              </p>
            </div>
          </article>

          {/* 3 noticias secundarias apiladas en formato horizontal */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {secondaryNews.map((news) => (
              <article
                key={news.title}
                className="flex flex-col overflow-hidden rounded-panel border border-border-strong bg-surface-card shadow-sm transition-colors hover:border-brand sm:flex-row"
              >
                <div className="relative h-44 w-full shrink-0 overflow-hidden bg-space sm:h-auto sm:w-44">
                  <img
                    src={news.image}
                    alt={news.alt}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                        {news.category}
                      </span>
                      <span className="flex items-center gap-1 font-mono text-xs text-ink-muted">
                        <Calendar className="size-3" aria-hidden="true" />
                        {news.date}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-ink">
                      {news.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {news.summary}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
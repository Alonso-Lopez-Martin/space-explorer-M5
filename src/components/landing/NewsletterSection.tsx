import { ArrowRight, Bell } from 'lucide-react';
import { Button } from '../ui/Button';

interface NewsletterSectionProps {
  onOpenSubscribe: () => void;
}

export function NewsletterSection({ onOpenSubscribe }: NewsletterSectionProps) {
  return (
    <section id="suscripcion" className="mx-auto max-w-5xl px-4 py-section sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-3xl flex-col items-center rounded-panel border border-border-strong bg-surface-card px-6 py-10 text-center shadow-sm sm:px-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand/35 bg-surface px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
          <Bell className="size-3.5" aria-hidden="true" />
          Boletín de Exploración
        </span>

        <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Recibe avisos de nuevos descubrimientos y módulos
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Suscríbete gratis para enterarte cuando incorporemos nuevas herramientas a Space Explorer
          o se publique un hallazgo importante sobre lunas, planetas, exoplanetas o espacio
          profundo.
        </p>

        <div className="mt-6">
          <Button variant="primary" onClick={onOpenSubscribe} className="px-7">
            Suscribirme ahora
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
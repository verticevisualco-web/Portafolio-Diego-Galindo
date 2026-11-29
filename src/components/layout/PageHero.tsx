import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro?: string;
  /** Contenido extra bajo la intro (p. ej. un botón). */
  children?: ReactNode;
}

/** Encabezado común de páginas interiores: titular en serif itálica a gran escala y entradilla. */
export function PageHero({ eyebrow, title, intro, children }: PageHeroProps) {
  return (
    <header className="container-editorial pt-[calc(var(--nav-height)+4rem)] md:pt-[calc(var(--nav-height)+6rem)]">
      <div className="reveal grid gap-8 border-b border-line pb-12 md:grid-cols-12 md:items-end md:pb-16">
        <div className="md:col-span-8">
          <p className="eyebrow mb-6">{eyebrow}</p>
          <h1 className="font-serif text-6xl italic leading-[0.9] tracking-tight sm:text-7xl md:text-[8rem]">{title}</h1>
        </div>
        {(intro || children) && (
          <div className="md:col-span-4 md:justify-self-end">
            {intro && <p className="max-w-sm text-base leading-relaxed text-muted">{intro}</p>}
            {children && <div className="mt-8">{children}</div>}
          </div>
        )}
      </div>
    </header>
  );
}

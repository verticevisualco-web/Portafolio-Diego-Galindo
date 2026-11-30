import type { CSSProperties } from "react";
import type { ClientMark, Metric } from "@/data/clients";

interface ClientsMarqueeProps {
  clients: ClientMark[];
  metrics: Metric[];
}

const styleClass: Record<ClientMark["style"], string> = {
  serif: "font-serif text-4xl md:text-6xl",
  "serif-italic": "font-serif italic text-4xl md:text-6xl",
  sans: "font-sans font-light text-2xl md:text-4xl tracking-tight",
  "sans-bold": "font-sans font-extrabold text-xl md:text-3xl tracking-[0.08em]",
};

function Row({ clients, reverse }: { clients: ClientMark[]; reverse?: boolean }) {
  // Se repite la lista hasta llenar el ancho y luego se duplica para que el bucle sea continuo
  // (la animación recorre el 50%).
  const base = Array.from({ length: Math.ceil(8 / clients.length) }, () => clients).flat();
  const loop = [...base, ...base];
  return (
    <div className="marquee marquee-mask overflow-hidden py-4">
      <ul
        className="marquee-track items-center"
        data-direction={reverse ? "reverse" : undefined}
        style={{ "--marquee-duration": `${clients.length * 6}s` } as CSSProperties}
      >
        {loop.map((c, i) => (
          <li
            key={`${c.name}-${i}`}
            aria-hidden={i >= clients.length}
            className={`flex shrink-0 items-center gap-14 pr-14 text-muted/70 transition-colors duration-500 hover:text-fg ${styleClass[c.style]}`}
          >
            {c.name}
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent/50" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Cinta de marcas en ligera perspectiva + cifras clave. */
export function ClientsMarquee({ clients, metrics }: ClientsMarqueeProps) {
  const half = Math.ceil(clients.length / 2);
  const twoRows = clients.length >= 8;
  return (
    <div>
      <div className="overflow-hidden [perspective:1200px]">
        <div className="origin-center [transform:rotateX(14deg)]">
          {twoRows ? (
            <>
              <Row clients={clients.slice(0, half)} />
              <Row clients={clients.slice(half)} reverse />
            </>
          ) : (
            <Row clients={clients} />
          )}
        </div>
      </div>
      {metrics.length > 0 && (
      <dl className="container-editorial mt-16 grid grid-cols-2 border-t border-line md:grid-cols-4">
        {metrics.map((m, i) => (
          <div key={m.label} className={`py-8 ${i > 0 ? "md:border-l md:border-line md:pl-8" : ""} ${i % 2 === 1 ? "border-l border-line pl-6 md:pl-8" : ""}`}>
            <dd className="font-serif text-5xl tabular-nums leading-none text-fg md:text-7xl">{m.value}</dd>
            <dt className="mt-3 text-xs uppercase tracking-[0.18em] text-muted">{m.label}</dt>
          </div>
        ))}
      </dl>
      )}
    </div>
  );
}

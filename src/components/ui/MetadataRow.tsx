import type { CSSProperties } from "react";

export interface MetadataItem {
  label: string;
  value: string | string[];
  /** Usa cifras tabulares (años, duraciones). */
  numeric?: boolean;
}

interface MetadataRowProps {
  items: MetadataItem[];
  className?: string;
}

/** Ficha técnica en tarjeta elevada: etiquetas finas, valores limpios y divisores de 1px. */
export function MetadataRow({ items, className = "" }: MetadataRowProps) {
  const visible = items.filter((item) => (Array.isArray(item.value) ? item.value.length > 0 : item.value));

  return (
    <dl
      className={`grid grid-cols-2 overflow-hidden rounded-[1.25rem] border border-line bg-elevated md:grid-cols-[repeat(var(--cols),minmax(0,1fr))] ${className}`}
      style={{ "--cols": visible.length } as CSSProperties}
    >
      {visible.map((item) => (
        <div
          key={item.label}
          className="border-b border-line p-5 even:border-l md:border-b-0 md:border-l md:p-6 md:first:border-l-0"
        >
          <dt className="eyebrow mb-2.5">{item.label}</dt>
          <dd className={`text-sm leading-relaxed text-fg ${item.numeric ? "tabular-nums" : ""}`}>
            {Array.isArray(item.value)
              ? item.value.map((v) => (
                  <span key={v} className="block">
                    {v}
                  </span>
                ))
              : item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

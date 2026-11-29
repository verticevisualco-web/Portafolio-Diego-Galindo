"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { Service } from "@/data/services";

interface ServicesTabsProps {
  services: Service[];
  labels: { includes: string; idealFor: string; tablist: string };
}

/** Pestañas accesibles (flechas izquierda/derecha) con lista de "Incluye". */
export function ServicesTabs({ services, labels }: ServicesTabsProps) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = services[active];

  const onKey = (e: KeyboardEvent) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + services.length) % services.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  if (!current) return null;

  return (
    <div>
      <div
        role="tablist"
        aria-label={labels.tablist}
        onKeyDown={onKey}
        className="-mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none]"
      >
        {services.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={selected}
              aria-controls={`panel-${s.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`shrink-0 cursor-pointer rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors duration-500 ease-cine ${
                selected ? "border-accent/60 bg-accent/10 text-fg" : "border-line text-muted hover:text-fg"
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      <div
        key={current.id}
        role="tabpanel"
        id={`panel-${current.id}`}
        aria-labelledby={`tab-${current.id}`}
        className="reveal mt-12 grid gap-12 md:grid-cols-12"
      >
        <div className="md:col-span-6">
          <h3 className="font-serif text-4xl leading-[1.05] md:text-6xl">{current.title}</h3>
          <p className="mt-6 max-w-md leading-relaxed text-muted">{current.description}</p>
          <p className="mt-8 text-sm">
            <span className="eyebrow mr-3">{labels.idealFor}</span>
            <span className="text-fg">{current.idealFor}</span>
          </p>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <p className="eyebrow mb-4">{labels.includes}</p>
          <ul className="border-t border-line">
            {current.includes.map((item) => (
              <li key={item} className="flex items-start gap-4 border-b border-line py-4 text-sm text-fg">
                <svg viewBox="0 0 16 16" aria-hidden className="mt-0.5 h-4 w-4 shrink-0 fill-none stroke-accent stroke-[1.25]">
                  <circle cx="8" cy="8" r="7" />
                  <path d="m5 8.2 2 2 4-4.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

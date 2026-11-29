"use client";

import { useMemo, useState } from "react";
import { categories, categoryOrder, type Category, type Project } from "@/data/projects";
import { ProjectCard } from "@/components/media/ProjectCard";

interface CategoryFilterProps {
  projects: Project[];
  allLabel: string;
  filterLabel: string;
  emptyLabel: string;
}

type Filter = Category | "all";

/** Filtro limpio por categoría con la cuadrícula de resultados. */
export function CategoryFilter({ projects, allLabel, filterLabel, emptyLabel }: CategoryFilterProps) {
  const [active, setActive] = useState<Filter>("all");

  const counts = useMemo(() => {
    const map = new Map<Category, number>();
    for (const p of projects) map.set(p.category, (map.get(p.category) ?? 0) + 1);
    return map;
  }, [projects]);

  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);
  const options: { value: Filter; label: string; count: number }[] = [
    { value: "all", label: allLabel, count: projects.length },
    ...categoryOrder.map((c) => ({ value: c, label: categories[c], count: counts.get(c) ?? 0 })),
  ];

  return (
    <>
      <div role="group" aria-label={filterLabel} className="mb-12 flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-5">
        {options.map((o) => {
          const selected = active === o.value;
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(o.value)}
              className={`relative cursor-pointer pb-1 text-sm tracking-wide transition-colors duration-500 ease-cine ${
                selected ? "text-fg" : "text-muted hover:text-fg"
              }`}
            >
              {o.label}
              <sup className="ml-1 text-[0.625rem] tabular-nums text-muted">{o.count}</sup>
              <span
                aria-hidden
                className={`absolute -bottom-[1.3rem] left-0 h-px bg-accent transition-all duration-500 ease-cine ${
                  selected ? "w-full" : "w-0"
                }`}
              />
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="py-20 text-muted">{emptyLabel}</p>
      ) : (
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {visible.map((p) => (
            <div key={p.slug} className="reveal">
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      )}
    </>
  );
}

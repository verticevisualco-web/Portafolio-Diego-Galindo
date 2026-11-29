import Link from "next/link";
import { categories, type Project } from "@/data/projects";
import { youtubeThumbnailChain } from "@/utils/youtube";
import { FallbackImage } from "./FallbackImage";

interface StackedProjectsProps {
  projects: Project[];
  viewLabel: string;
}

/**
 * Tarjetas que se apilan al hacer scroll (position: sticky con desfase creciente).
 * Sin JavaScript: el efecto lo resuelve el navegador.
 */
export function StackedProjects({ projects, viewLabel }: StackedProjectsProps) {
  return (
    <ol className="relative">
      {projects.map((p, i) => {
        const sources = p.poster ? [p.poster, ...youtubeThumbnailChain(p.youtubeId)] : youtubeThumbnailChain(p.youtubeId);
        return (
          <li
            key={p.slug}
            className="sticky mb-[12svh] last:mb-0"
            style={{ top: `calc(var(--nav-height) + ${i * 1.25}rem)` }}
          >
            <Link
              href={`/proyectos/${p.slug}`}
              className="group grid overflow-hidden rounded-[1.25rem] border border-line bg-elevated md:h-[72svh] md:grid-cols-12"
            >
              <div className="relative aspect-video overflow-hidden md:col-span-8 md:aspect-auto">
                <FallbackImage
                  sources={sources}
                  alt={p.title}
                  sizes="(min-width: 768px) 66vw, 100vw"
                  className="object-cover opacity-90 transition-all duration-[1400ms] ease-cine group-hover:scale-[1.03] group-hover:opacity-100"
                />
                <span className="absolute left-5 top-5 rounded-full border border-fg/20 bg-bg/60 px-3 py-1 text-[0.6875rem] uppercase tracking-[0.18em] text-fg backdrop-blur-md">
                  {categories[p.category]}
                </span>
              </div>
              <div className="flex flex-col justify-between gap-10 p-6 md:col-span-4 md:p-10">
                <div>
                  <p className="text-xs tabular-nums text-muted">
                    {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </p>
                  <h3 className="mt-6 font-serif text-4xl leading-[1] transition-colors duration-500 ease-cine group-hover:text-accent md:text-6xl">
                    {p.title}
                  </h3>
                  <p className="mt-5 text-sm leading-relaxed text-muted">{p.summary}</p>
                </div>
                <dl className="space-y-3 border-t border-line pt-5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">{p.client}</dt>
                    <dd className="tabular-nums text-fg">{p.year}</dd>
                  </div>
                  <dd className="text-muted">{p.role.join(" · ")}</dd>
                  <dd className="flex items-center gap-3 pt-2 text-fg">
                    {viewLabel}
                    <span aria-hidden className="transition-transform duration-500 ease-cine group-hover:translate-x-1.5">
                      →
                    </span>
                  </dd>
                </dl>
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

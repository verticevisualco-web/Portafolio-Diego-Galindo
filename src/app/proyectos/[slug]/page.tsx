import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FallbackImage } from "@/components/media/FallbackImage";
import { LiteYouTubeEmbed } from "@/components/media/LiteYouTubeEmbed";
import { MetadataRow, type MetadataItem } from "@/components/ui/MetadataRow";
import { categories, getNextProject, getPortfolioProjects, getProjectBySlug } from "@/data/projects";
import { site } from "@/data/site";
import { playerWidthClass } from "@/utils/aspect";
import { youtubeThumbnail } from "@/utils/youtube";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getPortfolioProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const image = project.poster ?? youtubeThumbnail(project.youtubeId, "hqdefault");
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, images: [image] },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const next = getNextProject(slug);
  const { labels } = site;

  const metadata: MetadataItem[] = [
    { label: labels.client, value: project.client },
    { label: labels.role, value: project.role },
    { label: labels.year, value: String(project.year), numeric: true },
    { label: labels.location, value: project.location },
    { label: labels.format, value: project.format ?? "" },
    { label: labels.duration, value: project.duration ?? "", numeric: true },
  ];

  return (
    <article>
      {/* Encabezado */}
      <header className="container-editorial reveal pt-[calc(var(--nav-height)+3rem)] md:pt-[calc(var(--nav-height)+5rem)]">
        <Link
          href="/proyectos"
          className="eyebrow transition-colors duration-500 ease-cine hover:text-accent"
        >
          ← {labels.backToProjects}
        </Link>
        <div className="mt-10 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-4 text-accent">{categories[project.category]}</p>
            <h1 className="font-serif text-5xl leading-[0.95] tracking-tight md:text-8xl">{project.title}</h1>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted md:col-span-4 md:justify-self-end">
            {project.summary}
          </p>
        </div>
      </header>

      {/* Video */}
      <section className="container-editorial reveal mt-12 [animation-delay:150ms] md:mt-16">
        <div className={playerWidthClass[project.aspectRatio]}>
          <LiteYouTubeEmbed
            id={project.youtubeId}
            title={project.title}
            aspectRatio={project.aspectRatio}
            poster={project.poster}
            playLabel={labels.play}
            priority
          />
        </div>
      </section>

      {/* Ficha técnica */}
      <section className="container-editorial mt-12 md:mt-16">
        <MetadataRow items={metadata} />
      </section>

      {/* Narrativa */}
      <section className="container-editorial mt-24 space-y-16 md:mt-32 md:space-y-24">
        {[
          { label: labels.challenge, body: project.narrative.challenge },
          { label: labels.approach, body: project.narrative.approach },
        ].map((block) => (
          <div key={block.label} className="grid gap-6 md:grid-cols-12 md:gap-8">
            <h2 className="eyebrow md:col-span-3 md:pt-3">{block.label}</h2>
            <p className="font-serif text-2xl leading-snug text-fg md:col-span-9 md:text-4xl md:leading-[1.2]">
              {block.body}
            </p>
          </div>
        ))}

        <div className="grid gap-6 md:grid-cols-12 md:gap-8">
          <h2 className="eyebrow md:col-span-3 md:pt-1">{labels.deliverables}</h2>
          <ul className="border-t border-line md:col-span-9">
            {project.narrative.deliverables.map((d, i) => (
              <li key={d} className="flex gap-6 border-b border-line py-4 text-fg">
                <span className="w-6 shrink-0 text-sm tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Fotogramas */}
      {project.stills.length > 0 && (
        <section className="container-editorial mt-24 md:mt-32">
          <h2 className="eyebrow mb-8">{labels.stills}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.stills.map((still) => (
              <figure key={still.src} className="relative aspect-[4/3] overflow-hidden bg-elevated">
                <FallbackImage
                  sources={[still.src]}
                  alt={still.alt}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Créditos */}
      {project.credits && project.credits.length > 0 && (
        <section className="container-editorial mt-24 md:mt-32">
          <div className="grid gap-6 md:grid-cols-12 md:gap-8">
            <h2 className="eyebrow md:col-span-3 md:pt-1">{labels.credits}</h2>
            <dl className="border-t border-line md:col-span-9">
              {project.credits.map((c) => (
                <div key={`${c.role}-${c.name}`} className="flex justify-between gap-6 border-b border-line py-4 text-sm">
                  <dt className="text-muted">{c.role}</dt>
                  <dd className="text-right text-fg">{c.name}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* Siguiente */}
      {next && (
        <nav className="container-editorial mt-32 md:mt-44">
          <Link href={`/proyectos/${next.slug}`} className="group block border-t border-line pt-10">
            <p className="eyebrow mb-4">{labels.nextProject}</p>
            <p className="font-serif text-4xl leading-tight text-fg transition-colors duration-500 ease-cine group-hover:text-accent md:text-7xl">
              {next.title}
              <span aria-hidden className="ml-4 inline-block transition-transform duration-500 ease-cine group-hover:translate-x-2">
                →
              </span>
            </p>
          </Link>
        </nav>
      )}
    </article>
  );
}

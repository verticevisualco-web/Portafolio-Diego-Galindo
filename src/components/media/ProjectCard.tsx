import Link from "next/link";
import { categories, type Project } from "@/data/projects";
import { youtubeThumbnailChain } from "@/utils/youtube";
import { FallbackImage } from "./FallbackImage";

interface ProjectCardProps {
  project: Project;
  sizes?: string;
}

export function ProjectCard({ project, sizes = "(min-width: 768px) 50vw, 100vw" }: ProjectCardProps) {
  const sources = project.poster
    ? [project.poster, ...youtubeThumbnailChain(project.youtubeId)]
    : youtubeThumbnailChain(project.youtubeId);

  return (
    <Link href={`/proyectos/${project.slug}`} className="group block">
      <div className="relative aspect-video overflow-hidden bg-elevated">
        <FallbackImage
          sources={sources}
          alt={project.title}
          sizes={sizes}
          className="object-cover opacity-90 transition-all duration-[1200ms] ease-cine group-hover:scale-[1.03] group-hover:opacity-100"
        />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-6 border-b border-line pb-5">
        <div className="min-w-0">
          <p className="eyebrow mb-2">
            {categories[project.category]} · {project.client}
          </p>
          <h3 className="font-serif text-2xl leading-tight text-fg transition-colors duration-500 ease-cine group-hover:text-accent md:text-3xl">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-muted">{project.role.join(" · ")}</p>
        </div>
        <span className="shrink-0 text-sm tabular-nums text-muted">{project.year}</span>
      </div>
    </Link>
  );
}

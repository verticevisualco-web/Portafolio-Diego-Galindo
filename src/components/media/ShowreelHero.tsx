import type { Project } from "@/data/projects";
import { LiteYouTubeEmbed } from "./LiteYouTubeEmbed";

interface ShowreelHeroProps {
  showreel: Project;
  name: string;
  title: string;
  manifesto: string;
  eyebrow: string;
  playLabel: string;
}

export function ShowreelHero({ showreel, name, title, manifesto, eyebrow, playLabel }: ShowreelHeroProps) {
  return (
    <section className="container-editorial pt-[calc(var(--nav-height)+3rem)] md:pt-[calc(var(--nav-height)+5rem)]">
      <div className="reveal mb-10 grid gap-6 md:mb-14 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="eyebrow mb-5">{title}</p>
          <h1 className="font-serif text-5xl leading-[0.95] tracking-tight text-fg sm:text-6xl md:text-8xl">
            {name}
          </h1>
        </div>
        <p className="max-w-sm text-base leading-relaxed text-muted md:col-span-4 md:justify-self-end md:text-right">
          {manifesto}
        </p>
      </div>

      <div className="reveal [animation-delay:150ms]">
        <LiteYouTubeEmbed
          id={showreel.youtubeId}
          title={showreel.title}
          aspectRatio={showreel.aspectRatio}
          poster={showreel.poster}
          playLabel={playLabel}
          priority
        />
        <div className="mt-4 flex items-center justify-between text-sm text-muted">
          <span className="eyebrow">{eyebrow}</span>
          {showreel.duration && <span className="tabular-nums">{showreel.duration}</span>}
        </div>
      </div>
    </section>
  );
}

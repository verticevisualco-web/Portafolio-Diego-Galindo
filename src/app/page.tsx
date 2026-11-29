import { notFound } from "next/navigation";
import { ShowreelHero } from "@/components/media/ShowreelHero";
import { ProjectCard } from "@/components/media/ProjectCard";
import { Button } from "@/components/ui/Button";
import { getFeaturedProjects, getShowreel } from "@/data/projects";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

export default function HomePage() {
  const showreel = getShowreel();
  if (!showreel) notFound();
  const featured = getFeaturedProjects();
  const { labels } = site;

  return (
    <>
      <ShowreelHero
        showreel={showreel}
        name={profile.name}
        title={profile.title}
        manifesto={profile.manifesto}
        eyebrow={labels.showreel}
        playLabel={labels.play}
      />

      <section className="container-editorial mt-28 md:mt-40">
        <header className="mb-12 flex flex-col gap-4 border-b border-line pb-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-3">{labels.featured}</p>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">{labels.featuredIntro}</h2>
          </div>
          <Button href="/proyectos" variant="text">
            {labels.allProjects}
          </Button>
        </header>

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {featured.map((project, i) => (
            <div key={project.slug} className={i % 2 === 1 ? "md:mt-24" : undefined}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </section>

      <section className="container-editorial mt-32 md:mt-44">
        <div className="border-t border-line pt-14 md:grid md:grid-cols-12 md:gap-8">
          <p className="eyebrow mb-6 md:col-span-3">{labels.about}</p>
          <div className="md:col-span-9">
            <p className="font-serif text-3xl leading-snug text-fg md:text-5xl md:leading-[1.15]">
              {profile.bio[0]}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/sobre-mi">{labels.about}</Button>
              <Button href="/contacto">{labels.contactCta}</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

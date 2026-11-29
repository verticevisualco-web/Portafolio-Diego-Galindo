import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { ShowreelHero } from "@/components/media/ShowreelHero";
import { StackedProjects } from "@/components/media/StackedProjects";
import { AboutSplit } from "@/components/sections/AboutSplit";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { ServicesTabs } from "@/components/sections/ServicesTabs";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { clients, metrics } from "@/data/clients";
import { getFeaturedProjects, getShowreel } from "@/data/projects";
import { profile } from "@/data/profile";
import { services } from "@/data/services";
import { site } from "@/data/site";

function SectionHeader({ eyebrow, title, action }: { eyebrow: string; title: string; action?: ReactNode }) {
  return (
    <Reveal
      as="header"
      className="mb-12 flex flex-col gap-6 border-b border-line pb-8 md:mb-16 md:flex-row md:items-end md:justify-between"
    >
      <div>
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="font-serif text-5xl leading-[1] md:text-7xl">{title}</h2>
      </div>
      {action}
    </Reveal>
  );
}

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
        location={profile.location}
        labels={{
          watch: labels.watchShowreel,
          close: labels.close,
          scrollHint: labels.scrollHint,
          showreel: labels.showreel,
        }}
      />

      <section className="container-editorial mt-28 md:mt-40">
        <SectionHeader
          eyebrow={labels.featured}
          title={labels.featuredIntro}
          action={
            <Button href="/proyectos" variant="text">
              {labels.allProjects}
            </Button>
          }
        />
        <StackedProjects projects={featured} viewLabel={labels.viewProject} />
      </section>

      <div className="mt-28 border-y border-line md:mt-40">
        <AboutSplit profile={profile} eyebrow={labels.about} ctaLabel={labels.about} />
      </div>

      <section className="container-editorial mt-28 md:mt-40">
        <SectionHeader eyebrow={labels.servicesEyebrow} title={labels.servicesTitle} />
        <ServicesTabs
          services={services}
          labels={{ includes: labels.includes, idealFor: labels.idealFor, tablist: labels.servicesEyebrow }}
        />
      </section>

      <section className="mt-28 md:mt-40">
        <div className="container-editorial">
          <SectionHeader eyebrow={labels.clientsEyebrow} title={labels.clientsTitle} />
        </div>
        <ClientsMarquee clients={clients} metrics={metrics} />
      </section>
    </>
  );
}

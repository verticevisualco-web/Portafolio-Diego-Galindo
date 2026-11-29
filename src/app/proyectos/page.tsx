import type { Metadata } from "next";
import { CategoryFilter } from "@/components/ui/CategoryFilter";
import { getPortfolioProjects } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: site.labels.projectsTitle,
  description: site.labels.projectsIntro,
};

export default function ProjectsPage() {
  const { labels } = site;

  return (
    <section className="container-editorial pt-[calc(var(--nav-height)+3rem)] md:pt-[calc(var(--nav-height)+5rem)]">
      <header className="reveal mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
        <h1 className="font-serif text-6xl leading-[0.95] tracking-tight md:col-span-7 md:text-8xl">
          {labels.projectsTitle}
        </h1>
        <p className="max-w-md text-base leading-relaxed text-muted md:col-span-5 md:justify-self-end">
          {labels.projectsIntro}
        </p>
      </header>
      <CategoryFilter
        projects={getPortfolioProjects()}
        allLabel={labels.filterAll}
        filterLabel={labels.filterLabel}
        emptyLabel={labels.emptyCategory}
      />
    </section>
  );
}

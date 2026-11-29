import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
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
    <>
      <PageHero eyebrow={labels.projectsEyebrow} title={labels.projectsTitle} intro={labels.projectsIntro} />
      <section className="container-editorial mt-12 md:mt-16">
        <CategoryFilter
          projects={getPortfolioProjects()}
          labels={{ all: labels.filterAll, filter: labels.filterLabel, empty: labels.emptyCategory, view: labels.viewProject }}
        />
      </section>
    </>
  );
}

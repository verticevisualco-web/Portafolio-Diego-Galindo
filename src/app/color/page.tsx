import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { AutoHeightFrame } from "@/components/media/AutoHeightFrame";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: site.labels.colorTitle,
  description: site.labels.colorIntro,
};

export default function ColorPage() {
  const { labels } = site;

  return (
    <>
      <PageHero eyebrow={labels.colorEyebrow} title={labels.colorTitle} intro={labels.colorIntro}>
        <Button href={labels.colorPage} external variant="line">
          {labels.colorOpenFull}
        </Button>
      </PageHero>

      {/* Página interactiva autocontenida (public/color-grading/index.html), generada desde color-grading/ */}
      <section className="mt-12 md:mt-16">
        <AutoHeightFrame src={labels.colorPage} title={labels.colorFrameTitle} />
      </section>
    </>
  );
}

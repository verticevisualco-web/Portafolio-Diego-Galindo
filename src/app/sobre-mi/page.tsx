import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { gear } from "@/data/gear";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: site.labels.about,
  description: profile.bio[0],
};

export default function AboutPage() {
  const { labels } = site;

  return (
    <div className="container-editorial pt-[calc(var(--nav-height)+3rem)] md:pt-[calc(var(--nav-height)+5rem)]">
      <header className="reveal grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow mb-5">{profile.title}</p>
          <h1 className="font-serif text-6xl leading-[0.95] tracking-tight md:text-8xl">{labels.about}</h1>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-muted md:col-span-6 md:col-start-7 md:pt-4">
          <p className="font-serif text-3xl leading-snug text-fg md:text-4xl">{profile.manifesto}</p>
          {profile.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="eyebrow">{profile.location}</p>
        </div>
      </header>

      <section className="mt-28 grid gap-6 border-t border-line pt-12 md:mt-36 md:grid-cols-12 md:gap-8">
        <h2 className="eyebrow md:col-span-3">{labels.aboutApproach}</h2>
        <ol className="space-y-8 md:col-span-9">
          {profile.approach.map((a, i) => (
            <li key={a} className="flex gap-6">
              <span className="w-6 shrink-0 pt-2 text-sm tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
              <p className="font-serif text-2xl leading-snug md:text-3xl">{a}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24 grid gap-6 border-t border-line pt-12 md:mt-32 md:grid-cols-12 md:gap-8">
        <h2 className="eyebrow md:col-span-3">{labels.aboutPath}</h2>
        <ul className="md:col-span-9">
          {profile.milestones.map((m) => (
            <li key={m.period} className="grid gap-2 border-b border-line py-6 first:pt-0 md:grid-cols-[10rem_1fr] md:gap-8">
              <span className="text-sm tabular-nums text-muted">{m.period}</span>
              <div>
                <p className="text-fg">{m.title}</p>
                <p className="mt-1 text-sm text-muted">{m.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-24 grid gap-6 border-t border-line pt-12 md:mt-32 md:grid-cols-12 md:gap-8">
        <h2 className="eyebrow md:col-span-3">{labels.aboutGear}</h2>
        <div className="grid gap-10 sm:grid-cols-2 md:col-span-9">
          {gear.map((g) => (
            <div key={g.label}>
              <h3 className="mb-3 text-sm text-accent">{g.label}</h3>
              <ul className="space-y-2 text-sm text-muted">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-24 md:mt-32">
        <Button href="/contacto">{labels.contactCta}</Button>
      </div>
    </div>
  );
}

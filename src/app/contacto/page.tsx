import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: site.labels.contactTitle,
  description: site.labels.contactIntro,
};

export default function ContactPage() {
  const { labels } = site;
  const { contact } = profile;

  return (
    <div className="container-editorial pt-[calc(var(--nav-height)+3rem)] md:pt-[calc(var(--nav-height)+5rem)]">
      <header className="reveal max-w-4xl">
        <p className="eyebrow mb-5">{labels.contactTitle}</p>
        <h1 className="font-serif text-5xl leading-[1] tracking-tight md:text-8xl">{labels.contactIntro}</h1>
      </header>

      <section className="mt-16 md:mt-24">
        <a
          href={`mailto:${contact.email}`}
          className="group inline-block font-serif text-3xl text-fg transition-colors duration-500 ease-cine hover:text-accent sm:text-5xl md:text-6xl"
        >
          {contact.email}
          <span className="mt-2 block h-px w-0 bg-accent transition-all duration-700 ease-cine group-hover:w-full" />
        </a>
        {contact.whatsapp && (
          <div className="mt-10">
            <Button href={contact.whatsapp} external>
              {labels.contactWhatsappCta}
            </Button>
          </div>
        )}
      </section>

      <dl className="mt-24 grid border-t border-line md:mt-32 md:grid-cols-3">
        <div className="border-b border-line py-8 md:border-b-0 md:pr-8">
          <dt className="eyebrow mb-3">{labels.contactAvailability}</dt>
          <dd className="text-fg">{contact.availability}</dd>
          <dd className="mt-1 text-sm text-muted">{contact.responseTime}</dd>
        </div>
        <div className="border-b border-line py-8 md:border-b-0 md:border-l md:px-8">
          <dt className="eyebrow mb-3">{labels.location}</dt>
          <dd className="text-fg">{profile.location}</dd>
        </div>
        <div className="py-8 md:border-l md:border-line md:pl-8">
          <dt className="eyebrow mb-3">{labels.contactSocials}</dt>
          {profile.socials.map((s) => (
            <dd key={s.href}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg transition-colors duration-500 ease-cine hover:text-accent"
              >
                {s.label}
              </a>
            </dd>
          ))}
        </div>
      </dl>
    </div>
  );
}

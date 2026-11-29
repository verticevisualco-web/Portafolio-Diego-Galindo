import Link from "next/link";
import type { SocialLink } from "@/data/profile";
import type { NavItem } from "@/data/site";

interface FooterProps {
  name: string;
  nameLines: [string, string];
  email: string;
  socials: SocialLink[];
  nav: readonly NavItem[];
  labels: { question: string; cta: string; rights: string; dot: string };
}

/** Cierre con pregunta, contacto directo y el nombre a escala monumental. */
export function Footer({ name, nameLines, email, socials, nav, labels }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-32 overflow-hidden border-t border-line md:mt-44">
      <div className="container-editorial grid gap-10 pt-16 md:grid-cols-12 md:pt-20">
        <p className="font-serif text-3xl leading-tight md:col-span-6 md:text-5xl">{labels.question}</p>
        <div className="flex flex-col gap-6 md:col-span-5 md:col-start-8 md:items-end md:justify-end">
          <a
            href={`mailto:${email}`}
            className="group inline-flex items-center gap-3 self-start rounded-full border border-line py-1.5 pl-5 pr-1.5 text-sm transition-colors duration-500 ease-cine hover:border-accent/50 md:self-auto"
          >
            {labels.cta}
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-bg transition-transform duration-500 ease-cine group-hover:translate-x-0.5">
              →
            </span>
          </a>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-[0.16em] text-muted md:justify-end">
            {socials.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors duration-500 hover:text-fg">
                {s.label}
              </a>
            ))}
            <a href={`mailto:${email}`} className="normal-case tracking-normal transition-colors duration-500 hover:text-accent">
              {email}
            </a>
          </div>
        </div>
      </div>

      <p
        aria-hidden
        className="mt-16 select-none text-center font-serif text-[clamp(3rem,14vw,15rem)] leading-[0.85] tracking-[-0.03em] text-fg md:mt-24"
      >
        <span className="block whitespace-nowrap">{nameLines[0]}</span>
        <span className="block whitespace-nowrap italic">
          {nameLines[1]}
          <span className="not-italic text-accent">{labels.dot}</span>
        </span>
      </p>

      <div className="container-editorial mt-8 flex flex-col gap-4 border-t border-line py-6 text-[0.6875rem] uppercase tracking-[0.16em] text-muted md:flex-row md:items-center md:justify-between">
        <span>
          <span className="tabular-nums">© {year}</span> {name} · {labels.rights}
        </span>
        <nav className="flex gap-6">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="transition-colors duration-500 hover:text-fg">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

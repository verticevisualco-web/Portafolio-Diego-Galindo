import type { SocialLink } from "@/data/profile";

interface FooterProps {
  name: string;
  email: string;
  socials: SocialLink[];
  rights: string;
}

export function Footer({ name, email, socials, rights }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-32 border-t border-line">
      <div className="container-editorial flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-2xl text-fg">{name}</p>
          <a
            href={`mailto:${email}`}
            className="mt-2 inline-block text-sm text-muted transition-colors duration-500 ease-cine hover:text-accent"
          >
            {email}
          </a>
        </div>
        <ul className="flex flex-wrap gap-6">
          {socials.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs tracking-[0.14em] uppercase text-muted transition-colors duration-500 ease-cine hover:text-fg"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted">
          <span className="tabular-nums">© {year}</span> {name}. {rights}
        </p>
      </div>
    </footer>
  );
}

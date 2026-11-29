import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  /** pill: píldora con círculo dorado · line: borde fino · text: texto con flecha */
  variant?: "pill" | "line" | "text";
  external?: boolean;
  className?: string;
}

/** Enlace con forma de botón. Sin sombras ni rellenos llamativos; el dorado solo en el detalle. */
export function Button({ href, children, variant = "pill", external = false, className = "" }: ButtonProps) {
  const base = "group inline-flex items-center gap-3 text-sm tracking-wide transition-colors duration-500 ease-cine";
  const styles = {
    pill: "rounded-full border border-line bg-elevated/60 py-1.5 pl-5 pr-1.5 text-fg hover:border-accent/50",
    line: "rounded-full border border-line px-6 py-3 text-fg hover:border-accent hover:text-accent",
    text: "text-fg hover:text-accent",
  }[variant];

  const arrow =
    variant === "pill" ? (
      <span
        aria-hidden
        className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-bg transition-transform duration-500 ease-cine group-hover:translate-x-0.5"
      >
        →
      </span>
    ) : (
      <span aria-hidden className="transition-transform duration-500 ease-cine group-hover:translate-x-1">
        →
      </span>
    );

  const content = (
    <>
      <span>{children}</span>
      {arrow}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${styles} ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {content}
    </Link>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "line" | "text";
  external?: boolean;
  className?: string;
}

/** Enlace con forma de botón: borde de 1px o texto con flecha. Sin sombras ni rellenos llamativos. */
export function Button({ href, children, variant = "line", external = false, className = "" }: ButtonProps) {
  const base =
    "group inline-flex items-center gap-3 text-sm tracking-wide transition-colors duration-500 ease-cine";
  const styles =
    variant === "line"
      ? "border border-line px-6 py-3 text-fg hover:border-accent hover:text-accent"
      : "text-fg hover:text-accent";

  const content = (
    <>
      <span>{children}</span>
      <span aria-hidden className="transition-transform duration-500 ease-cine group-hover:translate-x-1">
        →
      </span>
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

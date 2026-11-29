"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/data/site";

interface NavbarProps {
  brand: string;
  items: readonly NavItem[];
  homeLabel: string;
}

export function Navbar({ brand, items, homeLabel }: NavbarProps) {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
      <nav className="container-editorial flex h-[var(--nav-height)] items-center justify-between">
        <Link
          href="/"
          aria-label={homeLabel}
          className="font-serif text-xl tracking-tight text-fg transition-colors duration-500 ease-cine hover:text-accent"
        >
          {brand}
        </Link>
        <ul className="flex items-center gap-6 sm:gap-10">
          {items.map((item) => {
            const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={`text-xs tracking-[0.14em] uppercase transition-colors duration-500 ease-cine sm:text-[0.8125rem] ${
                    current ? "text-accent" : "text-muted hover:text-fg"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

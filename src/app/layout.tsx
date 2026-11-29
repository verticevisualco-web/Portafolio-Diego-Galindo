import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { PillNav } from "@/components/layout/PillNav";
import { Footer } from "@/components/layout/Footer";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import "./globals.css";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${profile.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: profile.name,
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0C0C0E",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-bg font-sans text-fg">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-elevated focus:px-4 focus:py-2"
        >
          {site.labels.skipToContent}
        </a>
        <PillNav
          brand={profile.nameLines}
          items={site.nav}
          socials={profile.socials}
          email={profile.contact.email}
          contactHref="/contacto"
          labels={{
            home: site.labels.home,
            menu: site.labels.menu,
            closeMenu: site.labels.close,
            contact: site.labels.contactTitle,
          }}
        />
        <main id="contenido">{children}</main>
        <Footer
          name={profile.name}
          nameLines={profile.nameLines}
          email={profile.contact.email}
          socials={profile.socials}
          nav={site.nav}
          labels={{
            question: site.labels.footerQuestion,
            cta: site.labels.contactCta,
            rights: site.labels.rights,
            dot: site.labels.footerWordmarkDot,
          }}
        />
      </body>
    </html>
  );
}

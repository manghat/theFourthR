import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Martian_Mono, Spectral } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { Footer } from "@/components/Footer";
import { SITE } from "@/content/site";
import "./globals.css";

/* Typefaces — "Star Atlas". Supersedes decision #28's trio (Instrument Serif ·
   Inter · IBM Plex Mono), all three of which had become the default reach
   rather than a choice. The physical object this set is drawn from is a
   19th-century engraved star atlas: a didone plate title, a text face built to
   be read by lamplight, and a wide technical mono for the plate annotations.
   Still self-hosted by next/font, so no request ever leaves for a font CDN. */

/* Display only, and deliberately so: a didone's hairlines thin out badly at
   small sizes on a dark ground. Nothing below ~1.2rem is set in it. The
   variable cut carries the optical-size axis, so the large settings thicken
   where they need to. */
const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

/* The reading face, and the LCP element's neighbour, so it stays preloaded for
   the same reason Inter did: the stylesheet waits on it either way. Two weights
   and both styles is the whole budget — 400/600 covers body and <strong>,
   italic covers <em> and the asides. */
const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

/* Mono is only ever used for eyebrows, labels and micro-copy — never for the
   LCP element — so it is not preloaded. On throttled 4G, preloading it stole
   bandwidth from the hero serif and pushed LCP past 2.5s. Martian is wide by
   design, so the label tracking in globals.css is tightened to compensate. */
const martianMono = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#070b12",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bodoni.variable} ${spectral.variable} ${martianMono.variable}`}
    >
      <body className="flex min-h-svh flex-col">
        <a className="skip-link" href="#main">
          Skip to the manifesto
        </a>
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}

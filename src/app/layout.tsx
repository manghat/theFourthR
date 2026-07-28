import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { Footer } from "@/components/Footer";
import { SITE } from "@/content/site";
import "./globals.css";

/* Typefaces called in decision #28 — self-hosted by next/font, so no request
   ever leaves for a font CDN. */
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/* Measured: dropping Inter's preload made things worse, not better (FCP 0.9s →
   1.4s), because the stylesheet still waits on it. Keep it preloaded. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/* Mono is only ever used for eyebrows, labels and micro-copy — never for the
   LCP element — so it is not preloaded. On throttled 4G, preloading it stole
   bandwidth from the hero serif and pushed LCP past 2.5s. One weight only:
   nothing in the design sets mono above 400. */
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: "400",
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
      className={`${instrumentSerif.variable} ${inter.variable} ${plexMono.variable}`}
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

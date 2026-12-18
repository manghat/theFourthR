import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Newsreader, Public_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { Footer } from "@/components/Footer";
import { Masthead } from "@/components/Masthead";
import { Observe } from "@/components/Observe";
import { RepoBar } from "@/components/RepoBar";
import { SITE } from "@/content/site";
import "./globals.css";

/* Newsreader carries every word you read — display to footnote — on its
   optical-size axis; Public Sans carries every part you operate. DESIGN.md. */
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal"],
  display: "swap",
});

/* Italic is its own family so it can skip the preload — it carries a few
   words (Reimagine, numerals, signatures), never the LCP text. */
const newsreaderItalic = Newsreader({
  variable: "--font-newsreader-italic",
  subsets: ["latin"],
  style: ["italic"],
  display: "swap",
  preload: false,
});

/* Not preloaded: the LCP text is serif, and on throttled 4G a preloaded sans
   competes with it for bandwidth (BUILD_NOTES.md, performance). */
const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

/* Mono carries the machinery (status, ids, numbers). Never the LCP text, so not preloaded. */
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s — ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.signer }],
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f3efe6",
  colorScheme: "light",
};

/* Marks the document before first paint so motion-only initial states apply
   only when JS will be there to finish them. Without JS, nothing hides. */
const MARK_JS = "document.documentElement.classList.add('js')";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${newsreader.variable} ${newsreaderItalic.variable} ${publicSans.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: MARK_JS }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <RepoBar />
        <Masthead />
        {children}
        <Footer />
        <Observe />
        <Analytics />
      </body>
    </html>
  );
}

# ASSETS

Every asset on the site and its licence. Nothing is hotlinked; nothing was taken from a reference or
competitor site. No generated images (budget: zero, by choice).

| Asset | Where | Source | Licence |
|---|---|---|---|
| Newsreader (variable, opsz + wght, roman + italic) | site type, via `next/font/google` (self-hosted at build) | Production Type / Google Fonts | SIL OFL 1.1 — `assets/fonts/OFL-newsreader.txt` |
| Public Sans (variable wght) | UI type, via `next/font/google` | USWDS / Google Fonts | SIL OFL 1.1 — `assets/fonts/OFL-publicsans.txt` |
| `assets/fonts/newsreader-latin-{300,400}-normal.woff`, `-400-italic.woff`, `public-sans-latin-600-normal.woff` | share images and apple icon (`next/og` needs font files) | Fontsource packaging of the same Google Fonts | SIL OFL 1.1 |
| Hand-drawn underline under *Reimagine* | `src/components/Hero.tsx` (inline SVG) | drawn in code for this site | project's own |
| Favicon `src/app/icon.svg`, `apple-icon` | generated in code (italic R + stroke) | this site | project's own |
| Share cards `opengraph-image`, `twitter-image`, `problems/opengraph-image` | rendered at build by `next/og` from `src/lib/og.tsx` | this site | project's own |

Research screenshots in `research/shots/` are of third-party sites, kept only as private design
references (computed styles in `research/raw/`). They are not served and must not be published.

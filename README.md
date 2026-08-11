# R Computers — Website

Premium single-page site for R Computers, Davangere. Next.js 16 (App Router, static export), TypeScript, Tailwind CSS 4, GSAP + ScrollTrigger, Lenis smooth scrolling, Lucide icons.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export into ./out
```

## Deploy to GitHub Pages

1. Push this project to the `main` branch of `ladwaneeraj/R-Computers`.
2. On GitHub: Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.

The workflow sets the `/R-Computers` base path automatically. With a custom domain (or a `<user>.github.io` repo) it serves from `/` with no changes needed.

## Editing business facts

Everything factual lives in one file: `src/lib/site.ts`.

Still pending there:

- `hours` — the Maps listing only showed "Closes 8 pm", so weekly hours are empty. Fill the array (an example format is in the comment) and the Location section and schema.org data both pick it up.
- `whatsapp` — currently assumes the shop number `087221 13803` is on WhatsApp. If a different number runs WhatsApp, change it (digits only, with country code).
- `reviews` — add real quotes from the Google listing to show featured review cards. The 4.6 rating and 62-review count are already wired in.
- `socials` — add Instagram/Facebook URLs if those profiles belong to the shop.
- `siteUrl` — update if you attach a custom domain.

Empty fields hide their UI rather than showing wrong data. Nothing on the site is invented.

## Artwork

All hardware visuals are hand-drawn SVG renders in `src/assets/hardware/`, indexed by `src/lib/hardware.ts`. They are deliberate: they give clean cutouts for the scroll-linked flying-hardware scenes, load in a few KB each, and can never 404. To swap any of them for a real product photograph, drop the image in `src/assets/` and change one line in `hardware.ts` (keep the `alt` text accurate).

## Performance and accessibility notes

- All scroll scenes animate `transform`/`opacity` only (GPU-composited), with `will-change` on moving layers.
- `prefers-reduced-motion` swaps every pinned/scrubbed scene for a static layout; Lenis and the particle canvas disable themselves.
- Mobile gets shorter pinned scenes, fewer particles, and no cursor-following effects.
- Fonts are self-hosted variable fonts (Space Grotesk, Inter, JetBrains Mono) via Fontsource.
- SEO: per-page metadata, Open Graph, canonical URL, `robots.txt`, `sitemap.xml`, and schema.org `ComputerStore` JSON-LD driven by `site.ts`.

## Structure

```
src/
  app/            layout (metadata + fonts), page, globals.css, sitemap, robots, icon
  components/
    sections/     Hero, HardwareScrollExperience, MotherboardSection, GPUSection,
                  PCAssembly, ProductShowcase, CCTVSection, PrinterSection,
                  RepairSection, WhySection, Reviews, LocationSection, Contact
    ui/           MagneticButton, TiltCard, SectionHeading, Particles, CursorGlow, ScrollProgress
    providers/    SmoothScroll (Lenis + GSAP ticker)
  lib/            site.ts (business facts), hardware.ts (artwork index), gsap.ts, useReducedMotion.ts
  assets/hardware/  SVG product renders
```

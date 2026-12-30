# Maxim Thermal Engineering — Website

Next.js (App Router) + TypeScript + Tailwind CSS 4, with GSAP/ScrollTrigger, Embla Carousel, React Hook Form + Zod and Resend.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (sitemap, OG, canonical links). Defaults to https://www.maximthermalengg.com |
| `RESEND_API_KEY` | Resend API key — server-only |
| `CONTACT_TO_EMAIL` | Inbox(es) receiving quote requests (comma-separated) |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend |

Without the Resend variables the form shows an honest "temporarily unavailable" error (HTTP 503) — it never fakes success.

## Project structure

```
src/
  app/                  routes (/, /about, /solutions, /solutions/[slug], /industries,
                        /waste-heat-recovery, /projects, /contact), api/contact, sitemap, robots
  components/
    layout/             Header, Footer, PageHero
    hero/               HeroSection (video background)
    sliders/            ServiceSlider (Embla + GSAP, data-driven)
    sections/           Industries, SolutionsGallery, WasteHeatDemo, Advantage, ProjectsShowcase, Contact
    animations/         RevealAnimation (site-wide [data-reveal]), CounterAnimation
    forms/              QuoteForm
    ui/                 Button, Icon (custom engineering SVGs), SectionHeading, JsonLd
  content/              services, industries, projects, company, navigation  ← edit content here
  lib/                  gsap registration, contact schema, waste-heat model, SEO helpers
  types/
public/images, public/videos
```

### Adding a solution
Add an object to `src/content/services.ts`. It automatically appears in the homepage slider, the Solutions dropdown, the footer, the quote form's service list, the sitemap and gets its own `/solutions/<slug>` page.

### Animations
Add `data-reveal` to any element for a one-time scroll reveal (`data-reveal="stagger"` reveals children in sequence; `data-draw` draws SVG icon strokes). All motion is disabled when the user prefers reduced motion.

## Deployment (Vercel)
1. Push to GitHub and import the repository in Vercel (framework preset: Next.js).
2. Add the environment variables above for Production and Preview.
3. Verify the sending domain in Resend.

## Legacy
`index.html` and `assets/` are the original single-file HTML version, kept for reference. The Next.js app does not use them; its assets are copies under `public/`.

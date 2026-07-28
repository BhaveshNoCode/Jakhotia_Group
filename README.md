# Jakhotia Group — Website

Production redesign of [jakhotiagroup.com](https://jakhotiagroup.com), built as a modern,
SEO-ready, animation-rich site. Content and images are taken **verbatim** from the existing site.

## Tech stack

- **Next.js 14** (App Router) — SSR/SSG, production-grade, SEO-friendly
- **React 18** + **TypeScript**
- **Tailwind CSS** — design system
- **Framer Motion** — load & scroll animations
- **next/image** — automatic AVIF/WebP optimization
- **next/font** — self-hosted Google Fonts (no layout shift)

All pages are statically prerendered (`○ Static`) for maximum speed and SEO.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Production

```bash
npm run build
npm run start
```

### Deploy
Zero-config on **Vercel** (recommended): push to Git and import, or run `npx vercel`.
Also runs on any Node host (`npm run build && npm run start`) or in Docker.

## SEO (already wired, ready to extend)

- Per-page `<title>`, meta description, canonical URLs (Metadata API)
- OpenGraph + Twitter cards
- `Organization` JSON-LD structured data
- Auto-generated `sitemap.xml` and `robots.txt`
- Semantic HTML, alt text, `en_IN` locale

Set the production domain in `lib/site.ts` (`site.url`) before deploying.

## Content & images

- All copy lives in **`lib/site.ts`** — one place to edit, taken word-for-word from the live site.
- All images are the originals downloaded from the live site, under **`public/images/`**.

### Logo
`public/images/logo.jpeg` is the company logo. To swap it, replace that file (keep the
name, or update `site.logo` in `lib/site.ts`). A transparent **PNG/SVG** would look
cleaner on dark areas (preloader, footer) than a white-background JPEG.

## Structure

```
app/                     Routes (App Router)
  page.tsx               Home
  about/                 About Us
  services/              PP woven sacks · watch distribution · logistics
  gallery/  careers/  contact/
  layout.tsx             Root: fonts, SEO, header/footer, JSON-LD
  sitemap.ts  robots.ts
components/               Header, Footer, Hero, Preloader, animation primitives…
lib/site.ts              All site content (verbatim)
public/images/           Real images from the live site
```

# Neuraedge.AI

Production website for [neuraedge.ai](https://neuraedge.ai) — an AI agency founded by Nitesh Sharma that builds internal tools, dashboards, forecasting models, and ad-automation engines for ecommerce operators.

## Tech Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4** (config-less, CSS-first theming)
- **Motion** (formerly Framer Motion) for scroll-reveal + count-up
- **Lucide React** for icons
- **Inter + Instrument Serif + JetBrains Mono** via Google Fonts
- **Vercel** deployment

## Local development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Deploy to Vercel

```bash
npm install -g vercel
vercel              # preview deployment
vercel --prod       # production
```

Or push to GitHub and import the repo at <https://vercel.com/new>.

## Custom domain

After deploying:
1. Buy `neuraedge.ai` from **Cloudflare Registrar** (~$60-70/year, at-cost) or **Porkbun**.
2. In Vercel project → Settings → Domains, add `neuraedge.ai`.
3. Vercel shows the DNS records to add at Cloudflare. Takes ~2 minutes to propagate.

## Project structure

```
.
├── app/
│   ├── layout.tsx        # Root layout, fonts, metadata
│   ├── page.tsx          # Home page (composes sections)
│   └── globals.css       # Tailwind v4 + design tokens
├── components/
│   ├── nav.tsx
│   ├── hero.tsx
│   ├── mission-band.tsx
│   ├── tool-gallery.tsx
│   ├── marquee.tsx
│   ├── services.tsx
│   ├── case-study.tsx
│   ├── pricing.tsx
│   ├── process.tsx
│   ├── team.tsx
│   ├── testimonials.tsx
│   ├── stack.tsx
│   ├── cta.tsx
│   ├── footer.tsx
│   ├── brand-mark.tsx    # Logo SVG component
│   ├── section-head.tsx  # Reusable section header
│   ├── reveal.tsx        # Motion scroll-reveal wrapper
│   └── count-up.tsx      # Number animation
├── lib/
│   └── utils.ts          # cn() class merge helper
├── public/
│   ├── favicon.svg
│   ├── logo.svg
│   └── og-image.svg
├── archive/              # v1.0 → v1.2 static HTML previews
└── ...config files
```

## Brand

- **Founder:** Nitesh Sharma
- **Senior team:** Tushar Mali, Vikas Pandey
- **Mission:** Solving every business problem through AI intelligence.
- **Palette:** `#f7f4ec` cream · `#0b0b0d` ink · `#ff4f0a` accent
- **Typography:** Inter / Instrument Serif italic / JetBrains Mono

## License

© 2026 Neuraedge.AI — All rights reserved.

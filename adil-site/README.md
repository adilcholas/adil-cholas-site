# Adil Cholas — Product Leadership Website

A world-class product-leadership brand site. Not a portfolio — a positioning system.
Built from the brand specification: dark graphite palette, one indigo accent, the
four-node **bridge spine** signature, and a case-study format built around decision logs.

**Thesis:** *Most product managers translate between rooms. Adil has worked in every room.*

## Stack

- **Next.js 15.5** (App Router, React 19, TypeScript, fully static / SSG)
- **Tailwind CSS 3.4** — design tokens defined in `tailwind.config.ts`
- **Framer Motion 11** — staggered hero load, scroll reveals, count-ups, interactive spine
- `next/font` self-hosting Inter + IBM Plex Mono (no third-party requests at runtime)

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
```

Deploy to Vercel/Netlify as-is — every route prerenders to static HTML.

## Architecture

```
app/
  layout.tsx            Root: fonts, metadata, Nav + Footer
  page.tsx              Homepage — 7 sections in argument order
  about/page.tsx        The career arc (HR → Design → Eng → Product)
  work/page.tsx         Case study index
  work/[slug]/page.tsx  Case study template — sticky rail + Decision Log (SSG)
  speaking/page.tsx     UN CSW69 highlight + animated counters
  writing/page.tsx      Essay index
  contact/page.tsx      Channels
  not-found.tsx         404
components/
  Spine.tsx             ★ Signature: animated/interactive four-node spine
  Hero.tsx  Bridge.tsx  SelectedWork.tsx  Principles.tsx  Speaking.tsx
  Writing.tsx  ContactCTA.tsx  Nav.tsx  Footer.tsx
  Reveal.tsx CountUp.tsx   Motion primitives (reduced-motion aware)
lib/
  content.ts            Single source of truth — all copy + case studies
```

## Editing content

Everything readable lives in `lib/content.ts` — hero copy, pillars, principles,
the five case studies (with decision logs), speaking, and writing. Components are
structural; change words in one file.

## Design system

Tokens in `tailwind.config.ts`: `ink-900/800/700`, `line`, `fg-100/400/600`,
`accent-500/300`, `signal`. Type scale and motion tokens follow the spec.
Accessibility floor: AAA body contrast, visible focus rings, `prefers-reduced-motion`
honored throughout (spine renders pre-drawn, reveals become opacity-only).

## Assets to add

See `public/README-assets.txt` — drop in the CV PDF and an OG image.

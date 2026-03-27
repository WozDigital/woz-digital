# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   ├── mockup-sandbox/     # Component preview server (design canvas)
│   └── woz-digital/        # Woz Digital marketing website (React + Vite)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts
├── pnpm-workspace.yaml     # pnpm workspace config
├── tsconfig.base.json      # Shared TS options
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck`
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/woz-digital` (`@workspace/woz-digital`)

Woz Digital marketing website for a premium AI consulting firm. React + Vite SPA with Wouter routing.

**Design System:**
- Colors: Navy (#001A57), Slate Blue (#4A6FA5), Sage (#566B68), Cream (#FAFBF3), Dark Grey (#333333), Mid Grey (#7D7D7D)
- Fonts: Raleway (headings, 600/700) + Montserrat (body, 400/500) via Google Fonts
- Tailwind CSS v4 with custom CSS variables
- Section transitions via gradient fades (not hard cuts)
- Scroll-reveal animations via IntersectionObserver in Layout.tsx
- Hover states: lift + color shift

**Components:**
- `src/components/Navbar.tsx` — Sticky nav, transparent → solid navy on scroll, mobile hamburger menu
- `src/components/Footer.tsx` — Dark navy 3-column footer with SVG node-and-line network pattern
- `src/components/FooterCTABand.tsx` — Full-width reusable CTA band (used on individual pages only, not in layout)
- `src/components/HomeHero.tsx` — Client component with Ken Burns bg, parallax scroll, staggered text reveal, scroll indicator
- `src/components/Dividers.tsx` — WaveNavyToCream, DiagonalCreamToNavy, ArcNavyToCream, GradientNavyToCream
- `src/components/ScrollRevealProvider.tsx` — IntersectionObserver for .reveal-on-scroll elements

**Animation System (globals.css):**
- `.reveal-on-scroll` — Base fade-up reveal (IntersectionObserver via ScrollRevealProvider)
- `.reveal-on-scroll.slide-right` — Slide-in from right variant (falls back to fade-up on mobile)
- `.reveal-on-scroll.scale-in` — Scale-up reveal with one-time pulseGlow animation
- `.reveal-on-scroll.line-expand` — Horizontal line scaleX animation
- `.reveal-on-scroll.woz-line-draw` — SVG stroke-dashoffset line draw
- `.hero-fade-in` — Page-load staggered text reveal (CSS animation with delays)
- `.animate-ken-burns` — Slow 20s zoom cycle for hero background
- All animations respect `prefers-reduced-motion: reduce`

**Pages:**
- `/` — Homepage: Hero (animated canvas particle network on #020d2e dark bg, cream particles at 15% opacity, slate blue accent particles, connection lines, bottom gradient fade to cream, staggered reveal, parallax scroll, scroll indicator), What We Believe preview (left/right with sage accent, slide-in beliefs), WOZ Approach preview (animated circles, line draw, pulse glow), Social proof (decorative quotation marks, network pattern bg), Bottom CTA (pull-quote editorial italic, accent line draw, decorative rules)
- `/point-of-view` — Network-node SVG hero, geometric thesis bg, Core Beliefs cards, WOZ Approach section, executive advisory CTA
- `/advisory` — WOZ methodology deep-dive with Warm-Up/Operate/Zoom phases
- `/about` — Founder bio with headshot, Behavioral Science section, What We Are Not cards
- `/case-studies` — Scrolling showcase of 5 case studies with alternating Navy/Sage backgrounds, 50/50 image-content split layout, count-up pull-stats (framer-motion), ElegantShape ambient floating layer, gradient section transitions, closing Slate Blue CTA band. JSON-LD structured data. Images for cases 4-5 are placeholders (files not yet provided).
- `/lets-talk` — Contact form

**Global Rules:**
- Zero em-dashes across all pages (use pipes, commas, or sentence restructuring)
- Images: `/hero-bridge.jpg` (stone bridge over water, no longer used on homepage), `/hero-forest.jpg` (Matt's autumn forest, unused), `/matt-wozniak.jpg` (headshot), `/logo-white.png`, `/case-study-1.png`, `/case-study-2.png`, `/case-study-3.png` (abstract geometric art for case studies)
- Dividers: All curved/wave/diagonal/arc SVG section dividers removed globally; sections meet with clean straight horizontal edges
- ParticleNetwork component: canvas-based animated particle field, 60 particles desktop / 30 mobile, prefers-reduced-motion fallback to static bg, cleanup on unmount

**Dev command:** `pnpm --filter @workspace/woz-digital run dev`
**Port:** 21150 (proxied at `/`)

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health`

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`).

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec.

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`.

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
- `src/components/FooterCTABand.tsx` — Full-width reusable CTA band above footer on every page
- `src/components/Layout.tsx` — Shared layout wrapping all pages (nav + footer + CTA band)

**Pages:**
- `/` — Homepage with full-bleed hero (forest/fog Unsplash photo + navy overlay, asymmetric treatment)
- `/point-of-view` — Placeholder article grid
- `/advisory` — Executive advisory services (placeholder)
- `/about` — Firm biography + portrait placeholder
- `/lets-talk` — Contact form (placeholder)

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

# Solution Architecture

## 1. Overview

A **static, data-driven Next.js App Router** portfolio. Content is TypeScript modules; pages are pre-rendered to HTML/CSS/JS for Cloudflare Pages. No runtime backend is required for the initial release.

```text
┌─────────────────────────────────────────────────────────────┐
│                     Cloudflare Pages                        │
│                      (static CDN)                           │
│                         out/                                │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTML / CSS / JS / assets
┌──────────────────────────▼──────────────────────────────────┐
│                 Next.js App Router (SSG)                    │
│  layout · pages · metadata · sitemap · not-found            │
└──────────────────────────┬──────────────────────────────────┘
                           │ imports
        ┌──────────────────┼──────────────────┐
        ▼                  ▼                  ▼
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│  Components   │  │  Data layer   │  │  Lib / Types  │
│  layout, UI,  │  │  profile.ts   │  │  constants    │
│  feature UI   │  │  projects.ts  │  │  metadata     │
│               │  │  experience…  │  │  utils, zod   │
└───────────────┘  └───────────────┘  └───────────────┘
```

## 2. Architectural Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Rendering | Static export (`output: 'export'`) | Cloudflare Pages free static hosting; no Node server |
| Content | TypeScript data modules | Editable without CMS; type-safe; no DB |
| Styling | Tailwind + CSS variables | Premium dark theme; consistent tokens |
| UI kit | shadcn/ui (selective) | Accessible primitives; own the source |
| Diagrams | Mermaid (client-rendered) | Diagrams-as-code; easy updates |
| Forms | Mailto / optional third-party later | No fake success without delivery |
| GitHub data | Manual `src/data` initially | No API keys; static-safe |
| Images | `images.unoptimized: true` | Required for static export |

## 3. Cloudflare Static Export Compatibility

### Compatible

- App Router pages with static generation
- `generateStaticParams` for `/projects/[slug]`
- Client components for interactivity (filters, mobile nav, Mermaid)
- `metadata` / Open Graph in layouts and pages
- Static `sitemap` / `robots.txt` (adapted for export constraints)
- Public assets under `public/`

### Incompatible (will not use)

- Server Actions / dynamic Route Handlers as request-time APIs
- Server-side image optimization
- Middleware requiring dynamic auth or request rewriting that breaks static hosting
- Runtime environment secrets for core pages
- ISR / SSR-only data fetching at request time

### Config baseline (Phase 1)

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

**Important (verified in Phase 1):** Next.js 16 `cacheComponents` / `partialPrefetching` (PPR) **cannot** be enabled with `output: "export"`. Those flags stay off for Cloudflare static hosting.

**Important (verified in Phase 7):** `src/app/sitemap.ts` and `src/app/robots.ts` must export `dynamic = "force-static"` for static HTML export.

### Cloudflare Pages settings

| Setting | Value |
|---------|-------|
| Framework preset | Next.js (Static HTML Export) |
| Production branch | `main` |
| Build command | `npx next build` |
| Build output directory | `out` |

## 4. Data Model (conceptual)

Content is separated from presentation. UI never invents career facts.

### Profile

- Identity, titles, location, summary, stats (verified only)
- Social links (email, LinkedIn, GitHub as configurable placeholders)
- Education (degree confirmed; institution/year configurable)
- CV path under `public/documents/`

### Experience

- Organization, role, location, start/end (nullable when unverified)
- Employment status (`current` | `previous`)
- Responsibilities, technologies, achievements, project links
- Flags such as `datesVerified` to control UI wording

### Skills

- Categories: Backend, Frontend, Architecture, Database, AI & Innovation, DevOps & Tools
- Items with name + short description
- **No percentage skill meters**

### Projects

- Slug, title, category, status (`completed` | `in-progress` | `planned` | `learning`)
- Technologies, features, responsibilities, modules
- Optional `githubUrl` / `demoUrl` only when real
- `featured` for home page

### Architecture topics

- Title, summary, Mermaid source, advantages, real-world usage notes
- Clear labeling of conceptual vs implemented examples

### GitHub repositories

- Manual curated list: name, description, tags, URL, featured

## 5. Layering

1. **Types** (`src/types`) – contracts for data
2. **Data** (`src/data`) – single source of truth for content
3. **Lib** (`src/lib`) – metadata helpers, constants, utils, validation
4. **Components** – layout, navigation, feature UI, shadcn primitives
5. **App** – routes, SEO metadata, composition only

This keeps updates to employment or projects as data edits, not UI rewrites.

## 6. Security (static portfolio)

- No secrets in repo; `.env.example` only for optional future public config (e.g. site URL)
- External links use `rel="noopener noreferrer"` (and `nofollow` where appropriate)
- No unsafe HTML injection; MDX only if needed later with sanitization discipline
- No visitor PII collection in v1
- Dependency hygiene during Phase 7/8

## 7. Accessibility & Performance Principles

- Semantic landmarks, keyboard navigation, focus rings, contrast
- `prefers-reduced-motion` respected for Framer Motion
- Minimal JS; lazy-load Mermaid and non-critical sections
- Font subsetting / next/font where compatible with static export
- Lighthouse validation in Phase 7–8

## 8. SEO Strategy

- Unique titles and meta descriptions per route
- Canonical + Open Graph + Twitter cards once `SITE_URL` is set
- `src/app/robots.ts` + `src/app/sitemap.ts` (static build output)
- Schema.org `Person` + `WebSite` JSON-LD via `JsonLd`
- Natural UAE-focused keywords in metadata — no stuffing
- Cloudflare Pages `_headers` for baseline security headers

## 9. Risks and Mitigations

| Risk | Mitigation |
|------|------------|
| Invented employment dates | Placeholders + confirmation list |
| Overclaiming AI expertise | Explicit status labels on AI content |
| Mermaid heavy on mobile | Responsive container + zoom/scroll; lazy load |
| CV missing at launch | Download button disabled or “coming soon” until PDF provided |
| Static sitemap/robots quirks | Validate against Next.js export docs in Phase 7 |

## 10. Future (optional, post-v1)

- Public GitHub API enrichment (must degrade gracefully without tokens)
- Third-party contact form (Formspree / similar) if desired
- Custom domain + Cloudflare security headers
- Light theme toggle if low complexity after dark theme ships

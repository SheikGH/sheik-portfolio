# Implementation Roadmap

Work proceeds **sequentially**. After each phase: summary, files touched, checks run, how to test, then **wait for approval** before the next phase.

---

## Phase 0 – Requirements and Architecture (this phase)

**Goal:** Agree architecture, structure, dependencies, and content gaps before coding.

**Deliverables:**

- `README.md`
- `docs/ARCHITECTURE.md`
- `docs/IMPLEMENTATION_ROADMAP.md`
- `docs/PROJECT_STRUCTURE.md`
- `docs/CONTENT_CONFIRMATIONS.md`
- Scaffold directories only (no Next.js app yet)

**Exit criteria:** Your written approval to start Phase 1.

---

## Phase 1 – Project Setup

**Goal:** Bootable Next.js + TypeScript + Tailwind + static export.

**Tasks:**

1. Initialize Next.js (App Router, TypeScript, ESLint, `src/`)
2. Configure Tailwind CSS and design tokens (CSS variables)
3. Set `output: 'export'`, `trailingSlash`, `images.unoptimized`
4. Install essentials: `framer-motion`, `lucide-react`, Mermaid-related deps, class-variance utilities for shadcn
5. Add selected shadcn/ui primitives (Button, Badge, Card, Sheet/Dialog as needed)
6. Create Cursor rules under `.cursor/rules/`
7. Add `.gitignore`, `.env.example`, baseline `README` scripts

**Dependencies (planned) and why:**

| Package | Purpose |
|---------|---------|
| `next`, `react`, `react-dom` | Framework |
| `typescript`, `@types/*` | Strict typing |
| `tailwindcss`, `postcss`, `autoprefixer` | Styling |
| `class-variance-authority`, `clsx`, `tailwind-merge` | Component variants / class merging |
| `lucide-react` | Icons |
| `framer-motion` | Subtle motion |
| `mermaid` | Architecture diagrams |
| `zod` | Optional validation for config/forms |
| `eslint` + Next ESLint config | Lint quality |

**Not installing initially:** CMS SDKs, databases, auth libraries, chart libraries, analytics SDKs, GitHub Octokit (optional later).

**Validation:**

```bash
npm run dev      # site loads
npm run lint
npm run build    # produces out/
```

**How you test:** Open localhost; confirm empty shell / placeholder page builds statically.

---

## Phase 2 – Design System and Layout

**Goal:** Premium dark navy theme + global chrome.

**Tasks:**

- Global CSS tokens (deep navy, dark blue, electric blue, purple accents, text grays)
- Header, desktop nav, mobile nav (keyboard accessible)
- Footer
- Reusable Button, Badge, Card, Section, Container
- Typography and spacing scale
- Focus styles + reduced-motion baselines

**Validation:** Resize desktop/mobile; tab through nav; visual consistency across placeholder pages.

---

## Phase 3 – Professional Profile

**Goal:** Recruiter-ready Home, About, Experience, Skills.

**Tasks:**

- `src/data/profile.ts`, `experience.ts`, `skills.ts`, `navigation.ts`
- Matching TypeScript interfaces
- Home: hero, verified stats, featured projects preview, skills preview, contact CTA
- About: narrative, leadership, education
- Experience: vertical timeline for all five employers (unverified dates as TBD)
- Skills: categorized badges + optional filters (no percentage meters)

**Validation:** Content matches master prompt; no invented dates/email; placeholders visible where needed.

---

## Phase 4 – Project Showcase

**Goal:** Accurate project listing + detail pages.

**Tasks:**

- `src/data/projects.ts` for all five projects
- Listing with category filters
- Status indicators (`in-progress`, `planned`, `learning`, etc.)
- `/projects/[slug]` via `generateStaticParams`
- GitHub links only for confirmed repos

**Projects:**

1. Estbyaan – Enterprise Survey Platform (professional / current)
2. AI Chatbot – E-Commerce (learning)
3. JobPilot AI (planned / in development)
4. Scripts_Auto_DotNetCore (developer tools)
5. Student Management System (learning / enterprise-style)

**Validation:** Planned work not shown as completed; filters work; detail routes export to static HTML.

---

## Phase 5 – Architecture and AI Showcase

**Goal:** Differentiating architecture + honest AI narrative.

**Tasks:**

- `/architecture` with Mermaid for Clean Architecture, Microservices, CQRS, API Gateway, AI Chatbot, RAG, MCP
- Explanations, advantages, conceptual usage notes
- `/ai-innovation` with Implemented / Learning / Planned sections
- Lazy-load Mermaid for performance

**Validation:** Diagrams readable on mobile; conceptual vs implemented clearly labeled.

---

## Phase 6 – GitHub and Contact

**Goal:** Repos + contact without fake forms.

**Tasks:**

- `/github` from manual metadata
- `/contact` with mailto, LinkedIn placeholder, GitHub, location, CV download
- Editable links via `src/data/profile.ts`
- No success toast without a real delivery mechanism

**Validation:** Links open correctly; CV behaves correctly when PDF present or missing.

---

## Phase 7 – SEO, Security, Accessibility

**Goal:** Production polish for discoverability and quality.

**Tasks:**

- Per-page metadata, OG/Twitter, JSON-LD Person/WebSite
- Sitemap + robots.txt (static-compatible)
- External link `rel` attributes
- A11y pass (landmarks, contrast, keyboard, alt text)
- Security pass (no secrets, dependency review)
- Performance pass (fonts, lazy diagrams, Lighthouse)

**Validation:** Lighthouse categories; manual keyboard/screen-reader spot checks.

---

## Phase 8 – Testing and Deployment

**Goal:** Live site on Cloudflare Pages.

**Tasks:**

- Full production build + fix errors
- Page/link/image/mobile/CV checks
- GitHub repo + push
- Cloudflare Pages connect + deploy
- Beginner deployment guide in README
- Confirm auto-redeploy on commit

**Validation:** Public URL works; `out/` matches Cloudflare settings.

---

## Approval Gate

After **this document** and related Phase 0 docs are reviewed:

> Reply with approval (e.g. “Approve Phase 0” / “Proceed to Phase 1”) and any corrections to architecture, content, or priorities.

Phase 1 will not start until that approval.

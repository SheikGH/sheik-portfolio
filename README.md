# Sheik Abdul Khadar – Professional Developer Portfolio

Premium, recruiter-friendly personal portfolio for **Sheik Abdul Khadar** — Senior Full Stack Developer | .NET Technical Lead | Solution Architect | AI-Enabled Application Developer.

Target audience: recruiters, hiring managers, technical managers, and clients in the **UAE (Abu Dhabi / Dubai)** market.

---

## Status

**Phase 8 complete — ready for GitHub + Cloudflare Pages deployment**

All application phases (0–8) are implemented. Remaining work is publishing and filling optional content placeholders (email, LinkedIn, CV, unverified employment dates).

| Phase | Name | Status |
|-------|------|--------|
| 0 | Requirements and Architecture | Complete |
| 1 | Project Setup | Complete |
| 2 | Design System and Layout | Complete |
| 3 | Professional Profile | Complete |
| 4 | Project Showcase | Complete |
| 5 | Architecture and AI Showcase | Complete |
| 6 | GitHub and Contact | Complete |
| 7 | SEO, Security and Accessibility | Complete |
| 8 | Testing and Deployment | Complete (guide ready; publish when you push) |

---

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run typecheck
npm run build    # writes static site to out/
```

Optional static preview:

```bash
npx serve out
```

---

## Deploy to Cloudflare Pages (beginner)

**Full step-by-step guide:** [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

Summary:

1. Create a GitHub repository and push this project (`main`)
2. In Cloudflare → Workers & Pages → Create Pages project → Connect Git
3. Settings:

| Setting | Value |
|---------|-------|
| Framework preset | Next.js (Static HTML Export) |
| Production branch | `main` |
| Build command | `npx next build` |
| Build output directory | `out` |

4. Set env var `NEXT_PUBLIC_SITE_URL` to your live `https://….pages.dev` (or custom domain)
5. Deploy and test desktop + mobile

**Auto redeploy:** every `git push` to `main` triggers a new Cloudflare build.

---

## Documentation

| Document | Purpose |
|----------|---------|
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Beginner GitHub + Cloudflare guide |
| [docs/PHASE8_VALIDATION.md](docs/PHASE8_VALIDATION.md) | Validation results + checklist |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Solution architecture |
| [docs/IMPLEMENTATION_ROADMAP.md](docs/IMPLEMENTATION_ROADMAP.md) | Phase plan |
| [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md) | Folder structure |
| [docs/CONTENT_CONFIRMATIONS.md](docs/CONTENT_CONFIRMATIONS.md) | Content still needing your values |
| [docs/SECURITY.md](docs/SECURITY.md) | Security notes |

---

## Technology stack

| Component | Technology |
|-----------|------------|
| Framework | Next.js 16 App Router (static export) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Icons / motion / diagrams | Lucide, Framer Motion, Mermaid |
| Hosting | Cloudflare Pages (`out/`) |

No database, no mandatory backend, no required API keys.

---

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Hero, stats, featured projects, skills, recruiter CTA |
| `/about/` | Career narrative, leadership, education |
| `/experience/` | Employment timeline (TBD where unverified) |
| `/skills/` | Categorized skills + filters |
| `/projects/` | Filtered project showcase |
| `/projects/[slug]/` | Project details |
| `/architecture/` | Mermaid architecture diagrams |
| `/ai-innovation/` | Implemented / learning / planned AI work |
| `/github/` | Curated public repositories |
| `/contact/` | Contact channels + CV download gate |

---

## Editing content

| Content | File |
|---------|------|
| Name, email, LinkedIn, CV flag | `src/data/profile.ts` |
| Jobs / dates | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` |
| Projects | `src/data/projects.ts` |
| GitHub repos | `src/data/github.ts` |
| Architecture Mermaid sources | `src/data/architecture.ts` |
| AI innovation copy | `src/data/ai-innovation.ts` |

---

## Acceptance criteria status

- [x] Main pages implemented
- [x] Five projects represented accurately with detail pages
- [x] Skills categorized
- [x] Experience timeline displayed
- [x] Architecture diagrams working
- [x] AI innovation section implemented
- [x] GitHub repositories linked
- [x] CV download gated until PDF supplied
- [x] LinkedIn/contact configurable
- [x] Responsive layout + mobile nav
- [x] SEO metadata, sitemap, robots, JSON-LD
- [x] Accessibility landmarks / skip link / reduced motion
- [x] No exposed secrets; `npm audit` clean
- [x] Static export builds successfully
- [ ] Cloudflare Pages public URL (after you connect GitHub)
- [ ] Optional: email, LinkedIn, CV, remaining employment dates

---

## License / usage

Personal portfolio project for Sheik Abdul Khadar. Not a commercial SaaS product.

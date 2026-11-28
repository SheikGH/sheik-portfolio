# Target Project Structure

Folders below that already exist are **scaffolded empty for Phase 0**. Application files are created from Phase 1 onward.

```text
SheikPortfolio/
│
├── public/
│   ├── images/
│   │   ├── profile/          # professional photo placeholder
│   │   ├── projects/         # project thumbnails (synthetic / non-confidential)
│   │   └── architecture/     # optional static diagram assets
│   ├── documents/
│   │   └── Sheik_Abdul_Khadar_CV.pdf   # add when verified
│   ├── favicon.ico
│   └── robots.txt
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx                 # Home
│   │   ├── globals.css
│   │   ├── about/page.tsx
│   │   ├── experience/page.tsx
│   │   ├── skills/page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── architecture/page.tsx
│   │   ├── ai-innovation/page.tsx
│   │   ├── github/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── sitemap.ts               # static-compatible approach in Phase 7
│   │   └── not-found.tsx
│   │
│   ├── components/
│   │   ├── layout/                  # Header, Footer, Container, Section
│   │   ├── navigation/              # Desktop + mobile nav
│   │   ├── home/                    # Hero, Stats, Featured, CTA
│   │   ├── projects/                # Cards, filters, detail sections
│   │   ├── skills/
│   │   ├── experience/              # Timeline
│   │   ├── architecture/            # Mermaid renderer + topic panels
│   │   ├── contact/
│   │   └── ui/                      # shadcn + shared primitives
│   │
│   ├── data/
│   │   ├── profile.ts
│   │   ├── experience.ts
│   │   ├── skills.ts
│   │   ├── projects.ts
│   │   ├── architecture.ts
│   │   ├── github.ts
│   │   ├── ai-innovation.ts
│   │   └── navigation.ts
│   │
│   ├── lib/
│   │   ├── constants.ts             # SITE_URL, brand tokens helpers
│   │   ├── metadata.ts              # shared SEO helpers
│   │   ├── utils.ts                 # cn() etc.
│   │   └── validation.ts            # Zod schemas if needed
│   │
│   ├── types/
│   │   ├── profile.ts
│   │   ├── project.ts
│   │   ├── experience.ts
│   │   ├── skill.ts
│   │   └── architecture.ts
│   │
│   └── hooks/                       # only when a real shared hook is needed
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── IMPLEMENTATION_ROADMAP.md
│   ├── PROJECT_STRUCTURE.md
│   └── CONTENT_CONFIRMATIONS.md
│
├── .cursor/
│   └── rules/
│       ├── project-standards.mdc    # Phase 1
│       ├── architecture.mdc
│       ├── ui-ux.mdc
│       └── deployment.mdc
│
├── .github/
│   └── workflows/                   # optional CI lint/build later
│
├── .gitignore
├── .env.example                     # SITE_URL etc., no secrets
├── next.config.ts
├── package.json
├── tsconfig.json
├── postcss.config.mjs
├── components.json                  # shadcn config when initialized
└── README.md
```

## Notes

- Empty folders are placeholders only; unused abstractions will not be forced.
- `src/hooks` may stay empty until a shared client hook is justified.
- MDX is optional; initial content is TypeScript data. MDX can be added later for long-form articles if needed.
- Project name on disk: `SheikPortfolio` (workspace). Package name can be `sheik-portfolio`.

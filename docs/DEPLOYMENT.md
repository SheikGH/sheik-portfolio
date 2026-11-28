# Beginner Deployment Guide

Deploy this portfolio as a **static site** on **Cloudflare Pages** using **GitHub**.

You do **not** need a Node server, database, or paid plan for the basic site.

---

## What you will end up with

1. Code on GitHub (`main` branch)
2. Cloudflare Pages building on every push
3. A public URL like `https://your-project.pages.dev`
4. Optional custom domain later

---

## Prerequisites

- Node.js 20+ installed (`node -v`)
- A free [GitHub](https://github.com) account
- A free [Cloudflare](https://dash.cloudflare.com) account
- Git installed (`git --version`)

---

## Part A — Verify the site locally

From the project folder:

```bash
npm install
npm run lint
npm run typecheck
npm run build
```

Expected:

- Build succeeds
- An `out/` folder is created with `index.html`, page folders, `sitemap.xml`, `robots.txt`, and `_headers`

Preview the static files (optional):

```bash
npx serve out
```

Open the URL shown in the terminal and click through Home, Projects, Architecture, Contact.

---

## Part B — Put the project on GitHub

### B1. Create a GitHub repository

1. Open https://github.com/new
2. Repository name example: `sheik-portfolio`
3. Set visibility to **Public** (or Private if you prefer)
4. **Do not** add a README/license/.gitignore on GitHub (this project already has them)
5. Create repository

### B2. Initialize Git locally and push

In the project folder (PowerShell):

```bash
git init
git add .
git commit -m "Initial portfolio: Next.js static export for Cloudflare Pages"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sheik-portfolio.git
git push -u origin main
```

Replace `YOUR_USERNAME/sheik-portfolio` with your real GitHub path.

If GitHub asks you to sign in, use the browser/device login or a personal access token.

---

## Part C — Deploy with Cloudflare Pages

1. Sign in to Cloudflare → **Workers & Pages**
2. Choose **Create** → **Pages** → **Connect to Git**
3. Authorize Cloudflare to access GitHub if prompted
4. Select your `sheik-portfolio` repository
5. Configure build settings:

| Setting | Value |
|---------|-------|
| Framework preset | **Next.js (Static HTML Export)** |
| Production branch | `main` |
| Build command | `npx next build` |
| Build output directory | `out` |
| Root directory | `/` (default) |

6. Add an environment variable (recommended before first production deploy):

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_SITE_URL` | `https://YOUR_PROJECT.pages.dev` |

Use the real Pages URL after the first deploy if you do not know it yet, then update and redeploy.

7. Click **Save and Deploy**
8. Wait for the build log to finish successfully
9. Open the generated `*.pages.dev` URL

---

## Part D — Post-deploy checklist

On desktop and mobile:

- [ ] Home loads with hero and navigation
- [ ] About / Experience / Skills pages open
- [ ] Projects filters and detail pages work
- [ ] Architecture Mermaid diagrams render
- [ ] AI Innovation status labels look correct
- [ ] GitHub page links open repositories
- [ ] Contact shows placeholders or real links as configured
- [ ] `/sitemap.xml` and `/robots.txt` are reachable
- [ ] CV download remains disabled until you upload the PDF

Then set `NEXT_PUBLIC_SITE_URL` to the live URL (and custom domain later) so Open Graph, canonical URLs, and sitemap are correct.

---

## How automatic redeploys work

After GitHub is connected:

1. You edit code locally
2. You `git commit` and `git push` to `main`
3. Cloudflare Pages detects the push
4. It runs `npx next build` again
5. It publishes the new `out/` folder

No manual FTP upload is required.

---

## Updating content after go-live

| Change | Edit this file |
|--------|----------------|
| Email / LinkedIn / CV flag | `src/data/profile.ts` |
| Experience dates/roles | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` |
| Projects | `src/data/projects.ts` |
| GitHub repos list | `src/data/github.ts` |
| Architecture diagrams | `src/data/architecture.ts` |

Then:

```bash
npm run build
git add .
git commit -m "Update portfolio content"
git push
```

### Enable CV download

1. Add `public/documents/Sheik_Abdul_Khadar_CV.pdf`
2. Set `cvAvailable: true` in `src/data/profile.ts`
3. Commit and push

---

## Custom domain (optional)

1. In Cloudflare Pages → your project → **Custom domains**
2. Add your domain and follow DNS instructions
3. Update `NEXT_PUBLIC_SITE_URL` to `https://yourdomain.com`
4. Redeploy

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Build fails on Cloudflare | Confirm build command `npx next build` and output `out` |
| Blank pages / 404 on refresh | Keep `trailingSlash: true` (already configured) |
| Wrong sitemap/OG URLs | Set `NEXT_PUBLIC_SITE_URL` to the live HTTPS URL |
| Diagrams missing | Mermaid loads in the browser — check JS is not blocked |
| Git push rejected | Confirm remote URL and GitHub authentication |
| Node version errors | Use Node 20+ in Cloudflare build settings if needed |

---

## Security reminders

- Never commit `.env.local` with secrets (none are required for v1)
- `_headers` already ships basic browser security headers
- Do not publish confidential employer code or screenshots

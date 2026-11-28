import { profile } from "@/data/profile";

/**
 * Site-wide constants. Prefer editing `src/data/profile.ts` for career content.
 * Set SITE_URL after Cloudflare Pages / custom domain is known (Phase 7+).
 */
export const SITE_NAME = profile.fullName;
export const SITE_TITLE =
  "Sheik Abdul Khadar | Senior Full Stack Developer & Solution Architect";
export const SITE_DESCRIPTION =
  "Senior Full Stack Developer, .NET Technical Lead and Solution Architect with 12+ years of experience delivering enterprise applications in the UAE and India.";

/** Update after deployment, e.g. https://sheik-portfolio.pages.dev */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** @deprecated Prefer importing `profile` from `@/data/profile`. Kept for existing layout imports. */
export const PROFILE = {
  fullName: profile.fullName,
  shortName: profile.shortName,
  location: profile.location,
  title: profile.professionalTitle,
  githubUrl: profile.githubUrl,
  linkedInUrl: profile.linkedInUrl,
  email: profile.email,
  cvPath: profile.cvPath,
} as const;

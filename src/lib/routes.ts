import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/constants";

export type SiteRoute = {
  path: string;
  changeFrequency:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority: number;
};

/** Canonical site routes used by sitemap and SEO helpers. */
export const staticRoutes: SiteRoute[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/about/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/experience/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/skills/", changeFrequency: "monthly", priority: 0.85 },
  { path: "/projects/", changeFrequency: "weekly", priority: 0.95 },
  { path: "/architecture/", changeFrequency: "monthly", priority: 0.85 },
  { path: "/ai-innovation/", changeFrequency: "monthly", priority: 0.85 },
  { path: "/github/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact/", changeFrequency: "yearly", priority: 0.8 },
];

export function getAllSiteRoutes(): SiteRoute[] {
  const projectRoutes = projects.map((project) => ({
    path: `/projects/${project.slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...projectRoutes];
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

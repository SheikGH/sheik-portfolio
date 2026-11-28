import type { MetadataRoute } from "next";

import { getAllSiteRoutes, absoluteUrl } from "@/lib/routes";

/** Required for Next.js static export compatibility. */
export const dynamic = "force-static";

/**
 * Build-time sitemap for static export (Cloudflare Pages compatible).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return getAllSiteRoutes().map((route) => ({
    url: absoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}

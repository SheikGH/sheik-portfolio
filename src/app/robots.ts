import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/constants";

/** Required for Next.js static export compatibility. */
export const dynamic = "force-static";

/**
 * robots.txt generated at build time for static export.
 */
export default function robots(): MetadataRoute.Robots {
  const origin = SITE_URL.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}

import type { NextConfig } from "next";

/**
 * Static HTML export for Cloudflare Pages.
 * See: node_modules/next/dist/docs/01-app/02-guides/static-exports.md
 *
 * Note: cacheComponents / partialPrefetching (PPR) are incompatible with
 * output: "export" and are intentionally disabled.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

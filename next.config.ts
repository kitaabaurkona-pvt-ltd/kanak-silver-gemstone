import type { NextConfig } from "next";

/**
 * PAGES_EXPORT=1 builds a static copy of the site for GitHub Pages (see .github/workflows/pages.yml).
 * The normal build (Vercel / Node server) keeps API routes, the auth proxy and image optimisation.
 */
const isPagesExport = process.env.PAGES_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static export cannot use Cache Components (partial prerendering), so the Pages build turns it off.
  cacheComponents: !isPagesExport,
  partialPrefetching: !isPagesExport,
  ...(isPagesExport && { output: "export", basePath, trailingSlash: true, experimental: { useCache: true } }),
  images: {
    unoptimized: isPagesExport,
    // Product photos uploaded to Supabase Storage (and any CDN you add later)
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" }],
    formats: ["image/avif", "image/webp"],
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



import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  turbopack: {
    root: process.cwd(),
  },
  // Social preview images read these from disk (src/lib/og.tsx).
  outputFileTracingIncludes: {
    "/**/opengraph-image": ["./assets/fonts/*.ttf", "./public/logo-white.png"],
  },
  // Para Po was renamed Gising (v1.4.0); keep old project links working.
  async redirects() {
    return [
      { source: "/projects/para-po", destination: "/projects/gising", permanent: true },
    ];
  },
  experimental: {
    // Animate route changes with React <ViewTransition> (see app/template.tsx)
    viewTransition: true,
  },
};

export default nextConfig;
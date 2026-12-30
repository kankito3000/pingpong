import type { NextConfig } from "next";

/*
  Every page is prerendered to static HTML, the same model h1studio.ge uses.
  Cache Components (Next.js 16's per-request caching model) is left off on purpose:
  this is a content site, and the classic model gives real 404 status codes for free.
  See ARCHITECTURE.md before turning it on.
*/
const nextConfig: NextConfig = {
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

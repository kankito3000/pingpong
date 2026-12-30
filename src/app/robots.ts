import type { MetadataRoute } from "next";
import { site } from "@/site.config";

/* Closed to crawlers until launch day (NEXT_PUBLIC_SITE_LIVE=true), open afterwards. */
export default function robots(): MetadataRoute.Robots {
  if (!site.live) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}

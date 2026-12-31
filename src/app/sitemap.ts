import type { MetadataRoute } from "next";
import { getAllArticles, getCities, getSpots, sections } from "@/lib/content";
import { abs } from "@/lib/seo";

/* Built from the same files as the pages. Drafts stay out until they are published. */
export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["/", "/spots", "/map", ...sections.map((s) => `/${s}`), "/about"].map((path) => ({
    url: abs(path),
  }));
  const cities = getCities().map((c) => ({ url: abs(`/spots/${c.slug}`) }));
  const spots = getSpots().map((s) => ({
    url: abs(s.href),
    ...(s.checkedOn ? { lastModified: s.checkedOn } : {}),
  }));
  const articles = getAllArticles()
    .filter((a) => a.status === "published")
    .map((a) => ({ url: abs(a.href), lastModified: a.updated ?? a.published }));
  return [...fixed, ...cities, ...spots, ...articles];
}

import type { Metadata } from "next";
import { site } from "@/site.config";
import type { Article, City, Spot } from "./content";

export function abs(path: string) {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Per-page title, description, canonical and share tags in one call. */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  published,
  updated,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  published?: string;
  updated?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title,
      description,
      url: path,
      siteName: site.name,
      ...(type === "article" && published
        ? { publishedTime: published, modifiedTime: updated ?? published, authors: [site.author.name] }
        : {}),
    },
  };
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}

export function articleLd(a: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.published,
    dateModified: a.updated ?? a.published,
    author: { "@type": "Person", name: site.author.name, url: abs(site.author.url) },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: abs(a.href),
    ...(a.cover ? { image: abs(a.cover.src) } : {}),
  };
}

export function spotLd(s: Spot, city: City) {
  return {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: `${s.name} ping pong tables`,
    description: s.summary,
    url: abs(s.href),
    sport: "Table tennis",
    isAccessibleForFree: true,
    publicAccess: true,
    address: {
      "@type": "PostalAddress",
      ...(s.address ? { streetAddress: s.address } : {}),
      addressLocality: city.name,
      addressCountry: city.country,
    },
    ...(s.cover ? { image: abs(s.cover.src) } : {}),
  };
}

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  articleSchema,
  citySchema,
  spotSchema,
  type ArticleMeta,
  type CityMeta,
  type SpotMeta,
} from "./schema";

/*
  Content lives as plain .mdx files in /content and is read at build time.
  No database is involved in reading; Supabase is only used for things people write
  (newsletter sign-ups now, spot reports and player listings later).
*/

const ROOT = path.join(process.cwd(), "content");

export const sections = ["gear", "stories", "play"] as const;
export type Section = (typeof sections)[number];

export type City = CityMeta & { slug: string; body: string };
export type Spot = SpotMeta & { slug: string; city: string; body: string; href: string };
export type Article = ArticleMeta & { slug: string; section: Section; body: string; href: string };

function read(file: string) {
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { data, body: content.trim() };
}

function files(dir: string) {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => ({ slug: f.replace(/\.mdx$/, ""), file: path.join(full, f) }));
}

function parse<T>(schema: { parse: (v: unknown) => T }, data: unknown, file: string): T {
  try {
    return schema.parse(data);
  } catch (err) {
    throw new Error(`Content error in ${path.relative(process.cwd(), file)}\n${String(err)}`);
  }
}

/* ------------------------------------------------------------------ cities */

export function getCities(): City[] {
  return files("cities")
    .map(({ slug, file }) => {
      const { data, body } = read(file);
      return { ...parse(citySchema, data, file), slug, body };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getCity(slug: string): City | undefined {
  return getCities().find((c) => c.slug === slug);
}

/* ------------------------------------------------------------------- spots */

export function getSpots(city?: string): Spot[] {
  const cities = city ? [city] : getCities().map((c) => c.slug);
  return cities
    .flatMap((c) =>
      files(path.join("spots", c)).map(({ slug, file }) => {
        const { data, body } = read(file);
        return {
          ...parse(spotSchema, data, file),
          slug,
          city: c,
          body,
          href: `/spots/${c}/${slug}`,
        };
      }),
    )
    .sort((a, b) => a.order - b.order || a.code.localeCompare(b.code));
}

export function getSpot(city: string, slug: string): Spot | undefined {
  return getSpots(city).find((s) => s.slug === slug);
}

/* ---------------------------------------------------------------- articles */

export function getArticles(section: Section): Article[] {
  return files(section)
    .map(({ slug, file }) => {
      const { data, body } = read(file);
      return {
        ...parse(articleSchema, data, file),
        slug,
        section,
        body,
        href: `/${section}/${slug}`,
      };
    })
    .sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title));
}

export function getArticle(section: Section, slug: string): Article | undefined {
  return getArticles(section).find((a) => a.slug === slug);
}

export function getAllArticles(): Article[] {
  return sections
    .flatMap((s) => getArticles(s))
    .sort((a, b) => b.published.localeCompare(a.published));
}

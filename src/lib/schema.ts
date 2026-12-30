import { z } from "zod";

/*
  The content model. Every file in /content is checked against these shapes at build time,
  so a typo in a spot or a story fails the build instead of reaching the site.
*/

const isoDate = z
  .union([z.string(), z.date()])
  .transform((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v))
  .pipe(z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD"));

export const sourceSchema = z.object({
  title: z.string().min(1),
  url: z.url(),
});

export const coverSchema = z.object({
  /** Path under /public, e.g. /photos/bcn-ciutadella.jpg. Crop to 2740 × 1525 proportions. */
  src: z.string().startsWith("/"),
  alt: z.string().min(1),
  credit: z.string().optional(),
});

export const citySchema = z.object({
  name: z.string(),
  country: z.string(),
  /** One or two sentences that answer "can I play outdoors here?" */
  summary: z.string(),
  /** Groups that already organise games. We link to them; we do not match people ourselves. */
  groups: z
    .array(z.object({ name: z.string(), url: z.url(), note: z.string().optional() }))
    .default([]),
  /** Link to this city on the map of record, if there is a direct one. */
  mapUrl: z.url().optional(),
  sources: z.array(sourceSchema).default([]),
});

export const spotSchema = z.object({
  name: z.string(),
  /** Short code for stickers, QR codes and maps: city + number, e.g. BCN 01. */
  code: z.string().regex(/^[A-Z]{3} \d{2}$/),
  district: z.string().optional(),
  address: z.string().optional(),
  /** The direct answer: what is here, in one sentence. Search engines and AI answers quote this. */
  summary: z.string().min(20),
  tables: z.number().int().positive().nullable().default(null),
  net: z.enum(["steel", "concrete", "fabric", "none"]).nullable().default(null),
  surface: z.enum(["steel", "concrete", "stone", "composite"]).nullable().default(null),
  lit: z.boolean().nullable().default(null),
  wind: z.enum(["open", "some shelter", "sheltered"]).nullable().default(null),
  bestTime: z.string().nullable().default(null),
  crowd: z.string().nullable().default(null),
  access: z.string().nullable().default(null),
  /** What to type into a maps app to land on the tables. */
  mapQuery: z.string().optional(),
  /**
   * desk     written from sources, nobody from the Unit has played here yet
   * checked  played, measured and photographed in person
   */
  status: z.enum(["desk", "checked"]).default("desk"),
  checkedOn: isoDate.optional(),
  cover: coverSchema.optional(),
  /** More photos, shown under the plate. Same rules as the cover: table-shaped, real, yours. */
  photos: z.array(coverSchema).default([]),
  /** A film of the spot. `youtube` is the 11-character id from the video's address. */
  video: z
    .object({
      youtube: z.string().regex(/^[\w-]{11}$/, "Use the 11-character YouTube id, not the whole link"),
      title: z.string().min(1),
    })
    .optional(),
  sources: z.array(sourceSchema).default([]),
  order: z.number().default(100),
});

export const articleSchema = z.object({
  title: z.string(),
  /** One or two sentences. Also the meta description. */
  description: z.string().min(40).max(200),
  published: isoDate,
  updated: isoDate.optional(),
  /** draft pages are built and visible, with a Draft mark, but left out of the sitemap and feed. */
  status: z.enum(["draft", "published"]).default("draft"),
  /** Three to five lines that answer the question without reading on. */
  takeaways: z.array(z.string()).default([]),
  cover: coverSchema.optional(),
  sources: z.array(sourceSchema).default([]),
});

export type Source = z.infer<typeof sourceSchema>;
export type CityMeta = z.infer<typeof citySchema>;
export type SpotMeta = z.infer<typeof spotSchema>;
export type ArticleMeta = z.infer<typeof articleSchema>;

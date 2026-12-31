# Architecture

## What it is today

A static content site. Every page is built ahead of time from text files and served as plain HTML from Vercel's edge. There is no database read on any page.

```
content/*.mdx ──▶ src/lib/content.ts ──▶ pages in src/app ──▶ static HTML
                   (schema check)
visitor's email ──▶ server action ──▶ Supabase table `subscribers`
```

### Routes

| Address | Source | Notes |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Home table, newest spots and pieces |
| `/spots` | all cities and spots | |
| `/spots/[city]` | `content/cities/*.mdx` | "Outdoor ping pong in …", spots, groups |
| `/spots/[city]/[slug]` | `content/spots/<city>/*.mdx` | Plate, facts, notes, sources |
| `/map` | `public/map-tables.json` | Peter Ulrich's spots as dots, drawn by `src/lib/tableMap.ts`. No base map |
| `/gear`, `/stories`, `/play` | `content/<section>/*.mdx` | Shared templates in `ArticleViews.tsx` |
| `/about`, `/brand` | hand-written pages | `/brand` is `noindex` |
| `/sitemap.xml`, `/robots.txt`, `/feed.xml`, `/llms.txt` | generated from content | Drafts are left out |
| `…/opengraph-image` | `src/lib/og.tsx` | One share-image template for every page |

### Search and AI answers

- Each page type opens with a one-sentence direct answer (`summary` on spots, `description` and `takeaways` on articles).
- Structured data: `WebSite`, `BreadcrumbList`, `Article`, and `SportsActivityLocation` for spots.
- `/llms.txt` lists every spot and published piece with its one-line answer.
- The whole site is `noindex` until `NEXT_PUBLIC_SITE_LIVE=true`.

### Next.js 16 specifics

- Every page is prerendered to static HTML at build time. Dynamic routes export `generateStaticParams` and `dynamicParams = false`, so an address that is not in `/content` returns a real 404.
- Cache Components, the newer per-request caching model, is switched off in `next.config.ts`. A content site does not need it, and with it on, unknown addresses answer 200 with a "not found" page (a soft 404). Turn it on only when a feature needs live data on a page, and read the Next.js guide first.
- Read `node_modules/next/dist/docs/` before using a Next.js API you have not used in this project. It differs from older versions.

## Why this stack

It is the stack h1studio.ge already runs on (Next.js App Router, React 19, Tailwind, Supabase, Vercel), so there is one way of working across projects. It also has room for everything on the roadmap without a rewrite: the content stays in files, and features that need accounts or live data are added as Supabase tables and server actions beside it.

## What comes next, and where it will go

Each item has a condition. Do not start one before its condition is met.

| Later feature | Starts when | Where it goes |
| --- | --- | --- |
| Photos and short video on spots | First Barcelona footage is cut | `cover` in the spot file; add a `video` field and a click-to-load embed |
| Affiliate links | 3 gear guides are published | A `<Buy>` component for `.mdx` with `rel="sponsored"` and a visible disclosure |
| The map on city pages | The `/map` page has proved useful | Reuse `TableMap` with the city's bounds |
| Groups and "who to play with" | 5 cities are covered | `groups` in the city file first; a Supabase table `groups` when people submit their own |
| Spot reports from visitors | Someone asks for it | Supabase table `spot_reports` (spot code, note, photo), moderated before it shows |
| Second language | Launch plus 3 months | A `[lang]` segment and `content/<lang>/` folders; addresses stay the same in English |
| Shop, app, table projects | The site pays its own costs | Separate projects that link here |

The spot `code` (for example `BCN 01`) is the stable key for all of this: stickers, QR codes, reports and map links will use it.

## Security notes

- The Supabase key in the browser is the publishable key. Row-level security allows inserting a sign-up and nothing else.
- Content files can run code when they are built (that is what `.mdx` means), so only people you trust should be able to change `content/`.

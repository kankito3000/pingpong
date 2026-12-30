# Ping Pong Unit

A field guide to outdoor ping pong: where to play, what to carry and who you'll meet at the table.

"Ping Pong Unit" is a working name. It lives in one file, `src/site.config.ts`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # lint, types, content tests and a production build
```

## Stack

The same as h1studio.ge, one version newer where it matters:

- Next.js 16 (App Router) + React 19 + TypeScript, every page prerendered to static HTML
- Tailwind CSS 4, with the design tokens in `src/app/globals.css`
- Content as `.mdx` files in `content/`, checked against a schema at build time
- Supabase for anything people write (newsletter sign-ups now; spot reports and player listings later)
- Vercel for hosting, with Vercel Analytics

## Where things are

| Path | What |
| --- | --- |
| `content/` | Cities, spots, gear guides, stories, play guides. Start here to add anything. |
| `src/site.config.ts` | Name, description, navigation, social handles, the launch switch |
| `src/app/` | Routes. One folder per page type. |
| `src/components/` | The pieces pages are built from |
| `src/lib/` | Content loading, the schema, SEO helpers, share images |
| `public/brand/` | Logo files |
| `supabase/migrations/` | Database tables |
| `DESIGN.md` | The identity and its rules |
| `ARCHITECTURE.md` | How the site is put together, and what comes next |
| `CONTENT.md` | How to add a spot, a guide or a story |

## Deploy

1. Push the repository to GitHub and import it in Vercel. No build settings are needed.
2. Set `NEXT_PUBLIC_SITE_URL` to the real address.
3. For the newsletter form, create a Supabase project, run the SQL in `supabase/migrations/`, and set the two Supabase variables from `.env.example`.
4. On launch day, set `NEXT_PUBLIC_SITE_LIVE=true`. Until then the whole site is `noindex` and `robots.txt` turns crawlers away.

## Before launch

- Every article is marked `status: draft`. Drafts are visible on the site with a Draft mark, hidden from search engines, and left out of the sitemap and the feed. Change to `published` after you have read and corrected them.
- Every spot is marked `status: desk`: written from public sources, not yet played. Change to `checked` with a `checkedOn` date after a visit.
- The typeface (Albert Sans) is under the SIL Open Font License; the licence text is in `src/app/fonts/OFL.txt`.

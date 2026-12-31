@AGENTS.md

# Ping Pong Unit

A field guide to outdoor ping pong by Niko Kankava. Enthusiasm project first; affiliate income is a side effect, later.
The name is a working name: it lives in `src/site.config.ts` and nowhere else.

## Where things live

- Stack: Next.js 16 (App Router, fully static) + React 19 + TypeScript + Tailwind 4. Supabase for writes. Vercel for hosting.
- Content: `.mdx` files in `content/`, validated by `src/lib/schema.ts`. Read `CONTENT.md` before adding any.
- Design: tokens in `src/app/globals.css`, rules in `DESIGN.md`, live reference at `/brand`.
- Architecture and roadmap: `ARCHITECTURE.md`.

## Workflow

1. Make the change.
2. Run `npm run check` (lint, types, content tests, production build). All four must pass.
3. Look at the page in a browser at phone width and desktop width before calling it done.

## Rules

- Honesty about spots: a spot is `status: desk` until someone has played there. Never write a detail (surface, wind, light, crowd) that did not come from a visit or a listed source. Unknown stays unknown.
- No invented people, quotes, groups or product recommendations. Named products appear only after Niko has used them outdoors.
- Every article starts with the direct answer; `takeaways` hold the short version.
- Design rules are not suggestions: space separates things, never rules, boxes or cards; every page uses the `halves` split (name left, content right); four text sizes and three distances, all in `globals.css`; one orange ball per screen and never as text; photos use the table's 2740 × 1525 proportions; one typeface; sentence case; no stock photos.
- Do not add a dependency for something 30 lines of code can do.
- The map at `/map` shows Peter Ulrich's spots from pingpongmap.net. Always credit him and link to it. Publish only position, table count and type.
- Do not build an app, a shop or a login. They are on the Later list in `ARCHITECTURE.md`, each behind a condition.
- New words on the site follow the voice in `DESIGN.md`: short, warm, a bit dry. A friend at the table, not a sports shop.

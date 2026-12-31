# Ping Pong Unit: identity

The live version of this document is the `/brand` page. This file is the reasoning. The tokens are in `src/app/globals.css`.

## The idea

One table in an empty park. The page is open ground and almost nothing stands on it.

A regulation table is 2740 × 1525 mm everywhere in the world. It is the one object every outdoor player shares, so the name, the mark and the shape of every picture come from it. One table is one unit.

**The test for every decision:** if removing it changes nothing, remove it. If two things run together, move them apart instead of drawing a line between them.

## Space

Space is the only thing that separates. There are no rules, boxes, cards, plates, shadows or rounded corners.

| Token | Size | Between |
| --- | --- | --- |
| `--close` | 24 px | Parts of one thing |
| `--apart` | 48 to 80 px | Two things that belong together |
| `--section` | 112 to 224 px | Two subjects |

`<main>` is a `stack`, so everything a page puts directly inside it is a section apart. Pages do not set that distance themselves.

## Layout

There is one layout, `halves`. The page is split down the middle, where the net would be: the name of a thing on the left, the thing itself on the right. `PageIntro` and `Section` do this for you. Below 768 px the two halves stack.

Only three things use the full width: the map, a spot's photo and a film.

Lists are a name and one quiet line under it.

## Colour

| Token | Hex | Use |
| --- | --- | --- |
| `ground` | `#F3F5F4` | The page. Pale zinc, bright enough to read in full sun. |
| `ink` | `#000000` | Words and tables. |
| `steel` | `#59605F` | The second thing you read. |
| `line` | `#FFFFFF` | Markings on a black table. Nowhere else. |
| `ball` | `#FF5A00` | One circle per screen. |

The ball marks the current section in the navigation. On the home page it is on the table instead. It is never text, a button or a background.

## Type

Albert Sans by Andreas Rasmussen (Copenhagen), SIL Open Font License, self-hosted. 400 for reading, 500 for names. The wordmark alone is 600.

| Token | Size | Use |
| --- | --- | --- |
| `title` | 40 to 72 px | The page's name, once |
| `heading` | 22 to 28 px | Section names, names in lists. At weight 400, the opening sentence |
| `body` | 17 to 19 px | Everything you read |
| `small` | 15 px | The quiet line |

If something seems to need a fifth size, it needs more space. Sentence case everywhere, no labels above headings.

## The home table

One table, to scale, on open ground, next to the headline. On load the ball makes one legal serve and rests. Tap the table and the ball is played to that point. It is the only thing on the site that moves.

## Plans

Until a spot has a photo, its page shows a plan: its tables, counted and drawn to scale, straight on the page. A dashed outline means the count is not confirmed.

## Photography (when it arrives)

Natural light. Real players. The table is in the frame. Cropped to 2740 × 1525. No stock.

## Voice

A friend at the table, not a sports shop. Short, warm, a bit dry.

- Yes: "Carry three balls. A hedge takes one a week."
- No: "Elevate your outdoor game with our ultimate ball guide!"

Interface words say what happens: the button says "Sign up", the confirmation says "Signed up."

## Changing the name

1. Edit `name` and `shortName` in `src/site.config.ts`.
2. Regenerate the outlined wordmark in `public/brand/` (it is the name set in Albert Sans 600, tracking -0.035em).

The mark does not depend on the name.

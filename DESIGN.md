# Ping Pong Unit: identity

The live version of this document is the `/brand` page. This file is the reasoning.

## The idea

A regulation table is 2740 × 1525 mm, everywhere in the world. It is the one object every outdoor player shares, so the whole identity is taken from it. One table is one unit.

- The **name** says it.
- The **mark** is the table from above, split by its net.
- The **grid and every frame** use the table's proportions, nine by five.
- The **rules** between sections are white, like table markings.
- The **only colour** is the ball.

The direction is Copenhagen design-studio minimalism: one typeface, a lot of air, nothing decorative. The material references are the things public tables are made of: galvanised steel, concrete, matt black tops, white lines.

## Colour

| Token | Hex | Use |
| --- | --- | --- |
| `ground` (Zinc) | `#E6E9E8` | The page. Cool, not cream. |
| `line` | `#FFFFFF` | Rules and plates. |
| `ink` | `#000000` | Type and tables. Pure black, for contrast. |
| `steel` | `#59605F` | Secondary text. Passes AA on Zinc. |
| `concrete` | `#8D9195` | Posters and social posts. Not used on the site's pages. |
| `ball` | `#FF5A00` | One circle per screen. |

The ball rule in full: orange is always a circle, appears once per screen, and is never text, a button or a background. In the navigation it marks the current section. On the home page it sits on the table, so no navigation item carries it.

## Type

Albert Sans by Andreas Rasmussen (Copenhagen), SIL Open Font License, self-hosted.

- 400 for reading, 500 for headings, 600 for the wordmark. No other weights.
- Headings are tight (tracking down to -0.045em at display size) and never bold.
- Numbers use tabular figures wherever they line up or state a measurement.
- Sentence case everywhere. No all-caps labels, no small labels above headings.

The scale is defined once, in `src/app/globals.css`: display, title, heading, subhead, lead, body, small, note.

## Layout

- Twelve columns on wide screens, four on phones. Everything is left-aligned.
- Lists are rows with white rules, never cards. No shadows, no rounded corners, no pills.
- Plates (the white rectangles that hold a plan or a photo) are always 2740 × 1525.
- The footer carries a dimension line that reads 2740 mm. It is the only one on a normal page.

## The home table

The hero is a table, to scale: 20 mm edge lines, a 3 mm centre line, a net that overhangs 152.5 mm on each side, a 40 mm ball. The headline is a rally, one sentence on each side of the net. On load the ball makes one legal serve. Tap the table and the ball is played to that point. On a phone the table turns end-on and the net runs across the screen.

This is the one loud thing. Everything else on the site stays quiet.

## Plans

Until a spot has a photograph, its plate shows a plan: its tables, counted and drawn to scale. An outline means the count is not confirmed. This lets the site look finished before the photos exist, and it stays useful afterwards in lists.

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

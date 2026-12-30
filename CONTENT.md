# Adding content

Everything on the site is a text file in `content/`. Add a file, and its page, its share image, its sitemap entry and its place in the lists are made for you.

Run `npm test` after any change. It tells you what is wrong and in which file.

## A spot

Create `content/spots/<city>/<name-of-spot>.mdx`. The file name becomes the address.

```mdx
---
name: Parc de la Ciutadella
code: BCN 01                 # city letters + number, unique
district: Ciutat Vella
address: Northeast corner, behind the Cascada
summary: One sentence that says what is here. It is the first thing on the page and what search engines quote.
tables: 4                    # leave out if you do not know
net: steel                   # steel | concrete | fabric | none
surface: steel               # steel | concrete | stone | composite
lit: false                   # is there light after dark?
wind: some shelter           # open | some shelter | sheltered
bestTime: Weekday evenings from six
crowd: A dozen regulars, mixed level, winner stays
access: Public park, free
mapQuery: Taules de ping-pong, Parc de la Ciutadella, Barcelona
status: checked              # desk = from sources, checked = you played here
checkedOn: 2027-01-02
cover:                       # optional photo, cropped to the table's shape (2740 × 1525)
  src: /photos/bcn-01.jpg
  alt: Four blue tables under plane trees, two games in progress
photos:                      # optional, shown under your notes, two per row
  - src: /photos/bcn-01-net.jpg
    alt: Close-up of the steel net, bent at one end
  - src: /photos/bcn-01-evening.jpg
    alt: Two players under the trees at dusk
video:                       # optional film of the spot
  youtube: AbCdEfGhIjK       # the 11 characters after "v=" or "youtu.be/" in the video's link
  title: An evening at Ciutadella
order: 1
sources:
  - title: Where a fact came from
    url: https://example.com
---

Your notes, in your own words. What it is like to play here.
```

Photos: export at 2740 × 1525 pixels (or any size with those proportions), JPEG, under 500 KB each. The site crops to the table's shape, so frame the shot with that in mind. The film does not load anything from YouTube until someone presses play.

Leave out anything you have not checked. The page lists it under "Still to check".

Photos go in `public/photos/`. Until a spot has one, the site draws a plan from the table count.

## A city

Create `content/cities/<city>.mdx` with `name`, `country` (two letters), `summary`, optional `groups` (name, url, note) and `sources`. Then add spots in `content/spots/<city>/`.

## A guide or a story

Create a file in `content/gear/`, `content/play/` or `content/stories/`.

```mdx
---
title: How to play ping pong in the wind
description: One or two sentences, 40 to 200 characters. Also shown in search results.
published: 2027-01-05
status: draft                # change to published when you are happy with it
takeaways:
  - Three to five lines that answer the question for someone who reads nothing else.
---

The article. Use ## for sections. Start with the answer.
```

## The two switches

- `status: draft` on an article: visible on the site with a Draft mark, hidden from search engines, not in the sitemap or the feed.
- `status: desk` on a spot: marked "Not played yet" everywhere it appears.

/**
 * Everything that names the site lives here.
 * Changing the name later means editing this file and the logo, nothing else.
 */
export const site = {
  name: "Ping Pong Unit",
  shortName: "PPU",
  /** One sentence that says what the site is. Used for meta descriptions and AI answers. */
  description:
    "Ping Pong Unit is a field guide to outdoor ping pong: where to play, what to carry and who you'll meet at the table.",
  /** Shown on the home table, one sentence per half. */
  hero: ["Find a table.", "Bring a ball."] as const,
  /**
   * The public address. Set NEXT_PUBLIC_SITE_URL in Vercel once the domain is bought.
   * Until then, on Vercel it falls back to the project's own vercel.app address.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000")
  ).replace(/\/$/, ""),
  locale: "en",
  /**
   * The site stays hidden from search engines until this is "true".
   * Set NEXT_PUBLIC_SITE_LIVE=true in Vercel on launch day.
   */
  live: process.env.NEXT_PUBLIC_SITE_LIVE === "true",
  author: {
    name: "Niko Kankava",
    url: "/about",
  },
  /** Leave a handle empty and its link disappears from the footer. */
  social: {
    instagram: "",
    tiktok: "",
    youtube: "",
  },
  /** The map of record. We link to it instead of rebuilding it. */
  map: {
    name: "pingpongmap.net",
    url: "https://pingpongmap.net/",
  },
  nav: [
    { href: "/spots", label: "Spots" },
    { href: "/gear", label: "Gear" },
    { href: "/stories", label: "Stories" },
    { href: "/play", label: "Play" },
    { href: "/about", label: "About" },
  ],
} as const;

/** The unit: one regulation table, in millimetres. Every frame on the site uses its proportions. */
export const unit = {
  length: 2740,
  width: 1525,
  height: 760,
  netHeight: 152.5,
  netOverhang: 152.5,
  edgeLine: 20,
  centreLine: 3,
  ball: 40,
} as const;

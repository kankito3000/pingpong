import { getAllArticles, getCities, getSpots } from "@/lib/content";
import { abs } from "@/lib/seo";
import { site } from "@/site.config";

/* A plain-text map of the site for AI assistants: what it is, and where the answers are. */
export function GET() {
  const cities = getCities();
  const articles = getAllArticles().filter((a) => a.status === "published");
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "Spots marked “not played yet” are written from public sources listed on each page. Spots marked as played were visited in person.",
    "",
    "## Spots",
    ...cities.flatMap((c) => [
      `- [Outdoor ping pong in ${c.name}](${abs(`/spots/${c.slug}`)}): ${c.summary}`,
      ...getSpots(c.slug).map((s) => `  - [${s.name}](${abs(s.href)}): ${s.summary}`),
    ]),
    "",
    "## Guides and stories",
    ...(articles.length
      ? articles.map((a) => `- [${a.title}](${abs(a.href)}): ${a.description}`)
      : ["- None published yet."]),
    "",
    "## Map",
    `- [Map of ping pong tables worldwide](${abs("/map")}): spots from ${site.map.name} by ${site.map.author}`,
    "",
    "## About",
    `- [About ${site.name}](${abs("/about")})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

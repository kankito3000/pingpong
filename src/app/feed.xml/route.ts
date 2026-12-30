import { getAllArticles } from "@/lib/content";
import { abs } from "@/lib/seo";
import { site } from "@/site.config";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* RSS for published guides and stories. */
export function GET() {
  const items = getAllArticles()
    .filter((a) => a.status === "published")
    .map(
      (a) => `    <item>
      <title>${esc(a.title)}</title>
      <link>${abs(a.href)}</link>
      <guid>${abs(a.href)}</guid>
      <pubDate>${new Date(`${a.published}T08:00:00Z`).toUTCString()}</pubDate>
      <description>${esc(a.description)}</description>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(site.name)}</title>
    <link>${site.url}</link>
    <description>${esc(site.description)}</description>
    <language>${site.locale}</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}

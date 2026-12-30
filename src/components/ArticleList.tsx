import Link from "next/link";
import type { Article } from "@/lib/content";
import { Label } from "./Status";

/* Articles as rows: title, one-line description. No cards, no thumbnails until there are real photos. */
export function ArticleList({ articles, compact = false }: { articles: Article[]; compact?: boolean }) {
  if (!articles.length) {
    return <p className="rule-t pt-4 text-steel">Nothing here yet. The first pieces are being written.</p>;
  }
  return (
    <ul className="rule-b">
      {articles.map((a) => (
        <li key={a.href} className="rule-t">
          <Link
            href={a.href}
            className={`group grid gap-x-6 gap-y-1 py-4 md:py-5 ${compact ? "" : "md:grid-cols-12"}`}
          >
            <span
              className={`text-subhead underline-offset-[0.2em] decoration-2 group-hover:underline ${compact ? "" : "md:col-span-5"}`}
            >
              {a.title}
            </span>
            <span className={`text-small text-steel md:text-body ${compact ? "" : "md:col-span-6"}`}>
              {a.description}
            </span>
            {!compact && (
              <span className="md:col-span-1 md:justify-self-end">
                {a.status === "draft" && <Label>Draft</Label>}
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}

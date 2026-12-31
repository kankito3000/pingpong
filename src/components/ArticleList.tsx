import Link from "next/link";
import type { Article } from "@/lib/content";

/* Title, then one sentence. `compact` leaves the sentence out. */
export function ArticleList({ articles, compact = false }: { articles: Article[]; compact?: boolean }) {
  if (!articles.length) {
    return <p className="text-steel">Nothing here yet. The first pieces are being written.</p>;
  }
  return (
    <ul className="space-y-10">
      {articles.map((a) => (
        <li key={a.href}>
          <Link href={a.href} className="group block max-w-[34rem]">
            <span className="block text-heading decoration-1 underline-offset-[0.2em] group-hover:underline">
              {a.title}
            </span>
            {!compact && <span className="mt-2 block">{a.description}</span>}
            {a.status === "draft" && <span className="mt-1 block text-small text-steel">Draft</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

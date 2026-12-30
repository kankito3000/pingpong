import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { sectionCopy } from "@/components/ArticleViews";
import { getArticle, getArticles } from "@/lib/content";

export const alt = "Ping Pong Unit";
export const size = ogSize;
export const contentType = ogContentType;

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles("stories").map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle("stories", (await params).slug);
  return ogImage({ title: a?.title ?? sectionCopy["stories"].title, note: sectionCopy["stories"].title });
}

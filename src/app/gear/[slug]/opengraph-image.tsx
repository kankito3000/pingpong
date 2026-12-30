import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { sectionCopy } from "@/components/ArticleViews";
import { getArticle, getArticles } from "@/lib/content";

export const alt = "Ping Pong Unit";
export const size = ogSize;
export const contentType = ogContentType;

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles("gear").map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle("gear", (await params).slug);
  return ogImage({ title: a?.title ?? sectionCopy["gear"].title, note: sectionCopy["gear"].title });
}

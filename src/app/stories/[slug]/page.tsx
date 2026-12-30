import type { Metadata } from "next";
import { ArticlePage, articleMeta, articleParams } from "@/components/ArticleViews";

/*
  Every page of this kind is built ahead of time from /content (see generateStaticParams).
  Any other address under this folder is a real 404.
*/
export const dynamicParams = false;

export function generateStaticParams() {
  return articleParams("stories");
}

export async function generateMetadata({ params }: PageProps<"/stories/[slug]">): Promise<Metadata> {
  return articleMeta("stories", (await params).slug);
}

export default async function Page({ params }: PageProps<"/stories/[slug]">) {
  return <ArticlePage section="stories" slug={(await params).slug} />;
}

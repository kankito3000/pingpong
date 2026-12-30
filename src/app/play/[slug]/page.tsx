import type { Metadata } from "next";
import { ArticlePage, articleMeta, articleParams } from "@/components/ArticleViews";

/*
  Every page of this kind is built ahead of time from /content (see generateStaticParams).
  Any other address under this folder is a real 404.
*/
export const dynamicParams = false;

export function generateStaticParams() {
  return articleParams("play");
}

export async function generateMetadata({ params }: PageProps<"/play/[slug]">): Promise<Metadata> {
  return articleMeta("play", (await params).slug);
}

export default async function Page({ params }: PageProps<"/play/[slug]">) {
  return <ArticlePage section="play" slug={(await params).slug} />;
}

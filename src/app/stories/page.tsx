import { ArticleIndex, sectionIndexMeta } from "@/components/ArticleViews";

export const metadata = sectionIndexMeta("stories");

export default function Page() {
  return <ArticleIndex section="stories" />;
}

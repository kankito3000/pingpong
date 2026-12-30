import { ArticleIndex, sectionIndexMeta } from "@/components/ArticleViews";

export const metadata = sectionIndexMeta("gear");

export default function Page() {
  return <ArticleIndex section="gear" />;
}

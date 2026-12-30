import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticle, getArticles, type Section as SectionName } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { Mdx } from "@/lib/mdx";
import { articleLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { ArticleList } from "./ArticleList";
import { Breadcrumb } from "./Breadcrumb";
import { JsonLd } from "./JsonLd";
import { PageIntro } from "./PageIntro";
import { Sources } from "./Sources";
import { Label } from "./Status";

/* Gear, Stories and Play share one index layout and one article layout. */

export const sectionCopy: Record<SectionName, { title: string; intro: string; description: string }> = {
  gear: {
    title: "Gear",
    intro:
      "What to carry to a public table, and what survives being used outside. Only things used outdoors get recommended, and every paid link is marked.",
    description:
      "Outdoor ping pong gear: bats, balls, nets, bags and lights that work at public tables, with honest notes on each.",
  },
  stories: {
    title: "Stories",
    intro: "The people, makers and places behind outdoor ping pong.",
    description: "Stories from outdoor ping pong: the players, the table makers and the places where people play.",
  },
  play: {
    title: "Play",
    intro: "How to find a game wherever you are: the house rules, the etiquette, and the groups that already exist.",
    description: "How to find a game of outdoor ping pong: house rules, etiquette and local groups, city by city.",
  },
};

export function sectionIndexMeta(section: SectionName): Metadata {
  const c = sectionCopy[section];
  return pageMeta({ title: c.title, description: c.description, path: `/${section}` });
}

export function ArticleIndex({ section, children }: { section: SectionName; children?: React.ReactNode }) {
  const c = sectionCopy[section];
  return (
    <>
      <PageIntro title={c.title}>
        <p>{c.intro}</p>
      </PageIntro>
      <div className="wrap">
        <ArticleList articles={getArticles(section)} />
      </div>
      {children}
    </>
  );
}

export function articleParams(section: SectionName) {
  return getArticles(section).map((a) => ({ slug: a.slug }));
}

export function articleMeta(section: SectionName, slug: string): Metadata {
  const a = getArticle(section, slug);
  if (!a) return {};
  return {
    ...pageMeta({
      title: a.title,
      description: a.description,
      path: a.href,
      type: "article",
      published: a.published,
      updated: a.updated,
    }),
    // Drafts are visible to you, hidden from search engines.
    ...(a.status === "draft" ? { robots: { index: false, follow: false } } : {}),
  };
}

export function ArticlePage({ section, slug }: { section: SectionName; slug: string }) {
  const a = getArticle(section, slug);
  if (!a) notFound();
  const c = sectionCopy[section];
  const trail = [{ name: c.title, path: `/${section}` }];

  return (
    <article className="wrap pt-10 md:pt-20">
      <Breadcrumb trail={trail} />
      <div className="grid-page mt-5 gap-y-10 md:mt-8">
        <header className="col-span-full md:col-span-9">
          <h1 className="text-title">{a.title}</h1>
          <p className="mt-6 max-w-[38rem] text-lead md:mt-8">{a.description}</p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-steel">
            {a.status === "draft" && <Label>Draft</Label>}
            <span>
              {a.updated ? "Updated " : ""}
              <time dateTime={a.updated ?? a.published}>{formatDate(a.updated ?? a.published)}</time>
            </span>
          </p>
        </header>

        {a.takeaways.length > 0 && (
          <aside
            aria-label="The short version"
            className="col-span-full md:order-last md:col-span-4 md:col-start-9"
          >
            <div className="rule-t pt-4 md:sticky md:top-8">
              <h2 className="text-small font-medium">The short version</h2>
              <ul className="mt-3 space-y-3 text-small md:text-body">
                {a.takeaways.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </aside>
        )}

        <div className="col-span-full md:col-span-7">
          <div className="prose">
            <Mdx source={a.body} />
          </div>
          <Sources sources={a.sources} />
        </div>
      </div>
      <JsonLd data={articleLd(a)} />
      <JsonLd data={breadcrumbLd([...trail, { name: a.title, path: a.href }])} />
    </article>
  );
}

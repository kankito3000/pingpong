import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticle, getArticles, type Section as SectionName } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { Mdx } from "@/lib/mdx";
import { articleLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { ArticleList } from "./ArticleList";
import { Breadcrumb } from "./Breadcrumb";
import { JsonLd } from "./JsonLd";
import { PageIntro, Section } from "./PageIntro";
import { Sources } from "./Sources";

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
      <div className="wrap halves">
        <div className="md:col-start-2">
          <ArticleList articles={getArticles(section)} />
        </div>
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
    <article className="stack">
      <PageIntro title={a.title} before={<Breadcrumb trail={trail} />}>
        <p>{a.description}</p>
        <p className="mt-[var(--close)] text-small text-steel">
          {a.status === "draft" && "Draft. "}
          {a.updated ? "Updated " : ""}
          <time dateTime={a.updated ?? a.published}>{formatDate(a.updated ?? a.published)}</time>
        </p>
      </PageIntro>

      {a.takeaways.length > 0 && (
        <Section id="short-version" title="The short version">
          <ul className="max-w-[34rem] space-y-4">
            {a.takeaways.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Section>
      )}

      <div className="wrap halves">
        <div className="prose md:col-start-2">
          <Mdx source={a.body} />
        </div>
      </div>

      <Sources sources={a.sources} />
      <JsonLd data={articleLd(a)} />
      <JsonLd data={breadcrumbLd([...trail, { name: a.title, path: a.href }])} />
    </article>
  );
}

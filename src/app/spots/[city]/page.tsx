import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro, Section } from "@/components/PageIntro";
import { Sources } from "@/components/Sources";
import { SpotList } from "@/components/SpotList";
import { getCities, getCity, getSpots } from "@/lib/content";
import { Mdx } from "@/lib/mdx";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site } from "@/site.config";

/*
  Every page of this kind is built ahead of time from /content (see generateStaticParams).
  Any other address under this folder is a real 404.
*/
export const dynamicParams = false;

export function generateStaticParams() {
  return getCities().map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/spots/[city]">): Promise<Metadata> {
  const city = getCity((await params).city);
  if (!city) return {};
  return pageMeta({
    title: `Outdoor ping pong in ${city.name}`,
    description: city.summary,
    path: `/spots/${city.slug}`,
  });
}

export default async function Page({ params }: PageProps<"/spots/[city]">) {
  const city = getCity((await params).city);
  if (!city) notFound();
  const spots = getSpots(city.slug);
  const trail = [{ name: "Spots", path: "/spots" }];

  return (
    <>
      <PageIntro title={`Outdoor ping pong in ${city.name}`} before={<Breadcrumb trail={trail} />}>
        <p>{city.summary}</p>
      </PageIntro>

      <Section id="spots" title="Spots">
        <SpotList spots={spots} />
        <div className="prose mt-[var(--apart)]">
          <Mdx source={city.body} />
        </div>
      </Section>

      <Section id="who" title="Who to play with">
        {city.groups.length ? (
          <ul className="space-y-6">
            {city.groups.map((g) => (
              <li key={g.url}>
                <a href={g.url} rel="noopener" className="link">
                  {g.name}
                </a>
                {g.note && <span className="block text-small text-steel">{g.note}</span>}
              </li>
            ))}
          </ul>
        ) : (
          <p>No groups listed for {city.name} yet.</p>
        )}
        <ul className="mt-[var(--close)] space-y-3">
          <li>
            <Link href="/play/how-to-get-a-game" className="link">
              How to get a game at a public table
            </Link>
          </li>
          <li>
            <a href={city.mapUrl ?? site.map.url} rel="noopener" className="link">
              Every table in {city.name} on {site.map.name}
            </a>
          </li>
        </ul>
      </Section>

      <Sources sources={city.sources} />

      <JsonLd data={breadcrumbLd([...trail, { name: city.name, path: `/spots/${city.slug}` }])} />
    </>
  );
}


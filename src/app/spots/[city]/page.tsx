import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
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

      <div className="wrap">
        <SpotList spots={spots} />
      </div>

      <div className="wrap grid-page mt-[var(--section)] gap-y-12">
        <div className="col-span-full md:col-span-7">
          <div className="prose">
            <Mdx source={city.body} />
          </div>
          <Sources sources={city.sources} />
        </div>
        <aside className="col-span-full md:col-span-4 md:col-start-9" aria-labelledby="who">
          <div className="rule-t pt-4">
            <h2 id="who" className="text-subhead">
              Who to play with
            </h2>
            {city.groups.length ? (
              <ul className="mt-3 space-y-3">
                {city.groups.map((g) => (
                  <li key={g.url}>
                    <a href={g.url} rel="noopener" className="link font-medium">
                      {g.name}
                    </a>
                    {g.note && <span className="block text-small text-steel">{g.note}</span>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-steel">No groups listed for {city.name} yet.</p>
            )}
            <p className="mt-4">
              <Link href="/play/how-to-get-a-game" className="link">
                How to get a game at a public table
              </Link>
            </p>
            <p className="mt-2">
              <a href={city.mapUrl ?? site.map.url} rel="noopener" className="link">
                Every table in {city.name} on {site.map.name}
              </a>
            </p>
          </div>
        </aside>
      </div>

      <JsonLd data={breadcrumbLd([...trail, { name: city.name, path: `/spots/${city.slug}` }])} />
    </>
  );
}


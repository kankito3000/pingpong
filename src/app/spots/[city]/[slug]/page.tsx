import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Film } from "@/components/Film";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro, Section } from "@/components/PageIntro";
import { Sources } from "@/components/Sources";
import { SpecList } from "@/components/SpecList";
import { SpotList } from "@/components/SpotList";
import { TablePlan } from "@/components/TablePlan";
import { getCity, getSpot, getSpots } from "@/lib/content";
import { plural, sentenceCase } from "@/lib/format";
import { Mdx } from "@/lib/mdx";
import { breadcrumbLd, pageMeta, spotLd } from "@/lib/seo";
import { spotStatus } from "@/lib/status";
import { site } from "@/site.config";

/*
  Every page of this kind is built ahead of time from /content (see generateStaticParams).
  Any other address under this folder is a real 404.
*/
export const dynamicParams = false;

export function generateStaticParams() {
  return getSpots().map((s) => ({ city: s.city, slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/spots/[city]/[slug]">): Promise<Metadata> {
  const { city: citySlug, slug } = await params;
  const spot = getSpot(citySlug, slug);
  const city = getCity(citySlug);
  if (!spot || !city) return {};
  return pageMeta({
    title: `${spot.name}: ping pong tables in ${city.name}`,
    description: spot.summary,
    path: spot.href,
  });
}

export default async function Page({ params }: PageProps<"/spots/[city]/[slug]">) {
  const { city: citySlug, slug } = await params;
  const spot = getSpot(citySlug, slug);
  const city = getCity(citySlug);
  if (!spot || !city) notFound();

  const others = getSpots(citySlug).filter((s) => s.slug !== slug);
  const trail = [
    { name: "Spots", path: "/spots" },
    { name: city.name, path: `/spots/${city.slug}` },
  ];
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    spot.mapQuery ?? `${spot.name}, ${city.name}`,
  )}`;

  return (
    <>
      <article className="stack">
        <PageIntro title={spot.name} before={<Breadcrumb trail={trail} />}>
          <p>{spot.summary}</p>
        </PageIntro>

        {/* A photo once there is one, the plan drawing until then. Always table-shaped. */}
        <figure className="wrap">
          {spot.cover ? (
            <>
              <div className="relative aspect-table">
                <Image
                  src={spot.cover.src}
                  alt={spot.cover.alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              {spot.cover.credit && (
                <figcaption className="mt-3 text-small text-steel">{spot.cover.credit}</figcaption>
              )}
            </>
          ) : (
            <div className="halves items-end">
              <figcaption className="max-w-[20rem] text-small text-steel max-md:order-last">
                {spot.tables
                  ? `Plan: ${plural(spot.tables, "table")}, drawn to scale. Positions are not surveyed.`
                  : "Plan: table count not confirmed."}
              </figcaption>
              <TablePlan tables={spot.tables} className="block w-full" />
            </div>
          )}
        </figure>

        <Section id="facts" title="Facts">
          <SpecList
            items={[
              { term: "Tables", value: spot.tables },
              { term: "Net", value: spot.net && sentenceCase(spot.net) },
              { term: "Surface", value: spot.surface && sentenceCase(spot.surface) },
              { term: "Light after dark", value: spot.lit === null ? null : spot.lit ? "Yes" : "No" },
              { term: "Wind", value: spot.wind && sentenceCase(spot.wind) },
              { term: "Best time", value: spot.bestTime },
              { term: "Regulars", value: spot.crowd },
              { term: "Access", value: spot.access },
              { term: "Where", value: [spot.address, spot.district].filter(Boolean).join(". ") || null },
              { term: "Status", value: spotStatus(spot) },
              { term: "Code", value: spot.code },
            ]}
          />
          <ul className="mt-[var(--apart)] space-y-3">
            <li>
              <a href={maps} rel="noopener" className="link">
                Open in Google Maps
              </a>
            </li>
            <li>
              <a href={city.mapUrl ?? site.map.url} rel="noopener" className="link">
                Find it on {site.map.name}
              </a>
            </li>
          </ul>
        </Section>

        {spot.video && (
          <div className="wrap">
            <Film youtube={spot.video.youtube} title={spot.video.title} />
          </div>
        )}

        {spot.body.trim() && (
          <Section id="notes" title="Notes">
            <div className="prose">
              <Mdx source={spot.body} />
            </div>
          </Section>
        )}

        {spot.photos.length > 0 && (
          <ul className="wrap halves">
            {spot.photos.map((photo) => (
              <li key={photo.src}>
                <figure>
                  <div className="relative aspect-table">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 48rem) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  {photo.credit && <figcaption className="mt-3 text-small text-steel">{photo.credit}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        )}

        <Sources sources={spot.sources} />
      </article>

      {others.length > 0 && (
        <Section id="more-spots" title={`More spots in ${city.name}`}>
          <SpotList spots={others} />
        </Section>
      )}

      <JsonLd data={spotLd(spot, city)} />
      <JsonLd data={breadcrumbLd([...trail, { name: spot.name, path: spot.href }])} />
    </>
  );
}

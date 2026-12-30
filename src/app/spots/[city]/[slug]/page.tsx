import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Film } from "@/components/Film";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/PageIntro";
import { Sources } from "@/components/Sources";
import { SpecList } from "@/components/SpecList";
import { SpotList } from "@/components/SpotList";
import { SpotStatus } from "@/components/Status";
import { TablePlan } from "@/components/TablePlan";
import { getCity, getSpot, getSpots } from "@/lib/content";
import { plural, sentenceCase } from "@/lib/format";
import { Mdx } from "@/lib/mdx";
import { breadcrumbLd, pageMeta, spotLd } from "@/lib/seo";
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
      <article className="wrap pt-10 md:pt-20">
        <Breadcrumb trail={trail} />
        <header className="mt-5 md:mt-8">
          <h1 className="text-title">{spot.name}</h1>
          <p className="mt-6 max-w-[42rem] text-lead md:mt-8">{spot.summary}</p>
        </header>

        {/* Phone order: plate, facts, notes. Wide screens: plate and notes left, facts right. */}
        <div className="grid-page mt-10 gap-y-10 md:mt-14">
          {/* The plate: a photo once there is one, the plan drawing until then. Always table-shaped. */}
          <figure className="col-span-full md:col-span-7">
            <div className="relative aspect-table bg-line">
              {spot.cover ? (
                <Image
                  src={spot.cover.src}
                  alt={spot.cover.alt}
                  fill
                  priority
                  sizes="(min-width: 48rem) 58vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <TablePlan tables={spot.tables} className="absolute inset-0 size-full" />
              )}
            </div>
            <figcaption className="mt-2 flex justify-between gap-4 text-note text-steel">
              <span>
                {spot.cover
                  ? (spot.cover.credit ?? "")
                  : spot.tables
                    ? `Plan: ${plural(spot.tables, "table")}, drawn to scale. Positions are not surveyed.`
                    : "Plan: table count not confirmed."}
              </span>
              <span className="nums shrink-0">{spot.code}</span>
            </figcaption>
          </figure>

          <aside className="col-span-full md:col-span-4 md:col-start-9 md:row-span-2" aria-label="Facts">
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
                { term: "Status", value: <SpotStatus status={spot.status} checkedOn={spot.checkedOn} /> },
              ]}
            />
            <ul className="mt-6 space-y-2">
              <li>
                <a href={maps} rel="noopener" className="link font-medium">
                  Open in Google Maps
                </a>
              </li>
              <li>
                <a href={city.mapUrl ?? site.map.url} rel="noopener" className="link font-medium">
                  Find it on {site.map.name}
                </a>
              </li>
            </ul>
          </aside>

          <div className="col-span-full md:col-span-7">
            {spot.video && (
              <div className="mb-10 md:mb-14">
                <Film youtube={spot.video.youtube} title={spot.video.title} />
              </div>
            )}

            <div className="prose">
              <Mdx source={spot.body} />
            </div>

            {spot.photos.length > 0 && (
              <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-14 md:gap-6">
                {spot.photos.map((photo) => (
                  <li key={photo.src}>
                    <figure>
                      <div className="relative aspect-table bg-line">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(min-width: 48rem) 28vw, (min-width: 40rem) 50vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                      {photo.credit && <figcaption className="mt-2 text-note text-steel">{photo.credit}</figcaption>}
                    </figure>
                  </li>
                ))}
              </ul>
            )}
            <Sources sources={spot.sources} />
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <div className="mt-[var(--section)]">
          <Section id="more-spots" title={`More spots in ${city.name}`}>
            <SpotList spots={others} />
          </Section>
        </div>
      )}

      <JsonLd data={spotLd(spot, city)} />
      <JsonLd data={breadcrumbLd([...trail, { name: spot.name, path: spot.href }])} />
    </>
  );
}

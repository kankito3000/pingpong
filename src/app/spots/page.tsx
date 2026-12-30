import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { SpotList } from "@/components/SpotList";
import { getCities, getSpots } from "@/lib/content";
import { plural } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { site } from "@/site.config";

export const metadata = pageMeta({
  title: "Spots",
  description:
    "Public ping pong tables worth the trip, city by city: how many tables, what the net is made of, and what it is like to play there.",
  path: "/spots",
});

export default function Page() {
  const cities = getCities();
  return (
    <>
      <PageIntro title="Spots">
        <p>
          Public tables worth the trip, city by city. For every table everywhere, use{" "}
          <a href={site.map.url} rel="noopener" className="link">
            {site.map.name}
          </a>
          .
        </p>
      </PageIntro>

      <div className="space-y-[var(--section)]">
        {cities.map((city) => {
          const spots = getSpots(city.slug);
          return (
            <section key={city.slug} className="wrap" aria-labelledby={`city-${city.slug}`}>
              <div className="mb-5 flex items-baseline justify-between gap-6 md:mb-7">
                <h2 id={`city-${city.slug}`} className="text-heading">
                  <Link href={`/spots/${city.slug}`} className="underline-offset-[0.15em] decoration-2 hover:underline">
                    {city.name}
                  </Link>
                </h2>
                <p className="nums text-small text-steel md:text-body">{plural(spots.length, "spot")}</p>
              </div>
              <SpotList spots={spots} />
            </section>
          );
        })}
      </div>
    </>
  );
}

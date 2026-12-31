import Link from "next/link";
import { PageIntro, Section } from "@/components/PageIntro";
import { SpotList } from "@/components/SpotList";
import { getCities, getSpots } from "@/lib/content";
import { plural } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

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
          <Link href="/map" className="link">
            the map
          </Link>
          .
        </p>
      </PageIntro>

      {cities.map((city) => {
        const spots = getSpots(city.slug);
        return (
          <Section
            key={city.slug}
            id={`city-${city.slug}`}
            title={
              <Link href={`/spots/${city.slug}`} className="decoration-1 underline-offset-[0.2em] hover:underline">
                {city.name}
              </Link>
            }
            action={plural(spots.length, "spot")}
          >
            <SpotList spots={spots} />
          </Section>
        );
      })}
    </>
  );
}

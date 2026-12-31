import Link from "next/link";
import { ArticleIndex, sectionIndexMeta } from "@/components/ArticleViews";
import { Section } from "@/components/PageIntro";
import { getCities, getSpots } from "@/lib/content";
import { plural } from "@/lib/format";

export const metadata = sectionIndexMeta("play");

export default function Page() {
  const cities = getCities();
  return (
    <ArticleIndex section="play">
      <Section id="play-cities" title="City by city">
        <ul className="space-y-10">
          {cities.map((c) => (
            <li key={c.slug}>
              <Link href={`/spots/${c.slug}`} className="group block">
                <span className="block text-heading decoration-1 underline-offset-[0.2em] group-hover:underline">
                  {c.name}
                </span>
                <span className="mt-1 block text-small text-steel">
                  {plural(getSpots(c.slug).length, "spot")}
                  {c.groups.length ? `, ${plural(c.groups.length, "group")} to play with` : ", no groups listed yet"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </ArticleIndex>
  );
}

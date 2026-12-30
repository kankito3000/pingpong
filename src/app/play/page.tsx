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
      <div className="mt-[var(--section)]">
        <Section id="play-cities" title="City by city">
          <ul className="rule-b">
            {cities.map((c) => (
              <li key={c.slug} className="rule-t">
                <Link href={`/spots/${c.slug}`} className="group grid gap-x-6 gap-y-1 py-4 md:grid-cols-12 md:py-5">
                  <span className="text-subhead underline-offset-[0.2em] decoration-2 group-hover:underline md:col-span-5">
                    {c.name}
                  </span>
                  <span className="text-small text-steel md:col-span-7 md:text-body">
                    {plural(getSpots(c.slug).length, "spot")}
                    {c.groups.length ? `, ${plural(c.groups.length, "group")} to play with` : ", no groups listed yet"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </ArticleIndex>
  );
}

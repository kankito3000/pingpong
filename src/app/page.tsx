import Link from "next/link";
import { ArticleList } from "@/components/ArticleList";
import { HeroTable } from "@/components/HeroTable";
import { Section } from "@/components/PageIntro";
import { SpotList } from "@/components/SpotList";
import { getArticles, getCities, getSpots } from "@/lib/content";
import { site } from "@/site.config";

export default function Home() {
  const spots = getSpots();
  const cities = getCities();
  const gear = getArticles("gear");
  const reading = [...getArticles("play"), ...getArticles("stories")];

  return (
    <>
      <div className="wrap halves min-h-[62svh] !items-center max-md:!gap-y-[var(--apart)]">
        <h1 className="text-title">
          {site.hero.map((line) => (
            <span key={line} className="block">
              {line}{" "}
            </span>
          ))}
        </h1>
        <HeroTable />
      </div>

      <div className="wrap halves">
        <p className="max-w-[34rem] text-heading font-normal md:col-start-2">{site.description}</p>
      </div>

      <Section
        id="home-spots"
        title="Spots"
        action={
          <ul className="space-y-1">
            <li>
              <Link href="/spots" className="link">
                All {spots.length} spots in {cities.length === 1 ? cities[0].name : `${cities.length} cities`}
              </Link>
            </li>
            <li>
              <Link href="/map" className="link">
                Every table on the map
              </Link>
            </li>
          </ul>
        }
      >
        <SpotList spots={spots.slice(0, 3)} />
      </Section>

      <Section id="home-gear" title="Gear">
        <ArticleList articles={gear.slice(0, 3)} compact />
      </Section>

      <Section id="home-reading" title="Play and stories">
        <ArticleList articles={reading.slice(0, 3)} compact />
      </Section>
    </>
  );
}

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
      <div className="wrap">
        <HeroTable lines={site.hero} />
      </div>

      <div className="wrap grid-page gap-y-8 pt-6 md:pt-10">
        <p className="col-span-full text-heading md:col-span-8">{site.description}</p>
        <ul className="col-span-full space-y-1.5 self-end md:col-span-3 md:col-start-10">
          <li>
            <Link href="/spots/barcelona" className="link">
              Start with Barcelona
            </Link>
          </li>
          <li>
            <Link href="/gear/what-to-carry" className="link">
              What to carry
            </Link>
          </li>
          <li>
            <Link href="/play/how-to-get-a-game" className="link">
              How to get a game
            </Link>
          </li>
        </ul>
      </div>

      <div className="mt-[var(--section)] space-y-[var(--section)]">
        <Section
          id="home-spots"
          title="Spots"
          action={
            <Link href="/spots" className="link">
              All {spots.length} spots in {cities.length === 1 ? cities[0].name : `${cities.length} cities`}
            </Link>
          }
        >
          <SpotList spots={spots.slice(0, 5)} />
        </Section>

        <div className="wrap grid-page gap-y-[var(--section)]">
          <div className="col-span-full md:col-span-6">
            <SubSection title="Gear" href="/gear">
              <ArticleList articles={gear.slice(0, 4)} compact />
            </SubSection>
          </div>
          <div className="col-span-full md:col-span-6">
            <SubSection title="Play and stories" href="/stories">
              <ArticleList articles={reading.slice(0, 4)} compact />
            </SubSection>
          </div>
        </div>

        <section className="wrap" aria-label="Mission">
          <p className="max-w-[20ch] text-title">
            Unite the outdoor ping pong community of the world. Create iconic spots all over it.
          </p>
          <p className="mt-6 text-body md:text-lead">
            <Link href="/about" className="link">
              About the Unit
            </Link>
          </p>
        </section>
      </div>
    </>
  );
}

function SubSection({ title, href, children }: { title: string; href: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-5 text-heading md:mb-7">
        <Link href={href} className="underline-offset-[0.15em] decoration-2 hover:underline">
          {title}
        </Link>
      </h2>
      {children}
    </section>
  );
}

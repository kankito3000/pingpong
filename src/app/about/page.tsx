import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { pageMeta } from "@/lib/seo";
import { site } from "@/site.config";

export const metadata = pageMeta({
  title: "About",
  description:
    "Ping Pong Unit is a field guide to outdoor ping pong, made by Niko Kankava, who plays almost every day. What it covers and how it works.",
  path: "/about",
});

export default function Page() {
  return (
    <>
      <PageIntro title="About the Unit">
        <p>
          {site.name} is a field guide to outdoor ping pong, made by someone who plays almost every day.
        </p>
      </PageIntro>

      <div className="wrap grid-page gap-y-12">
        <div className="prose col-span-full md:col-span-7">
          <h2 className="!mt-0">What is here</h2>
          <ul>
            <li>
              <strong>Spots.</strong> Public tables worth the trip, with the facts you need before you go.
            </li>
            <li>
              <strong>Gear.</strong> What to carry, and what survives being used outside.
            </li>
            <li>
              <strong>Stories.</strong> The players, makers and places behind the game.
            </li>
            <li>
              <strong>Play.</strong> How to find a game in a city where you know nobody.
            </li>
          </ul>

          <h2>How spots are marked</h2>
          <p>
            Every spot says whether it has been played in person. A spot marked “not played yet” was written from
            public sources, which are listed on its page, and its details wait for a visit. Nothing is described as
            if someone stood there when nobody did.
          </p>

          <h2>What is not here</h2>
          <p>
            A map of every table. That exists, it has been built by players since 2006, and it is very good:{" "}
            <a href={site.map.url} rel="noopener">
              {site.map.name}
            </a>
            . We link to it instead of copying it.
          </p>

          <h2>Money</h2>
          <p>
            The site is free to read. Some gear pages will carry affiliate links. They will always be marked, and
            nothing gets recommended because it pays.
          </p>

          <h2>Who makes it</h2>
          <p>
            {site.author.name}, in Tbilisi. He plays almost every day, and outdoor tables are his favourite place
            to do it.
          </p>

          <h2>How it looks</h2>
          <p>
            Every frame on the site has the proportions of one table, 2740 by 1525 millimetres. The rules are
            white, like table markings. The only colour is the ball. The typeface is Albert Sans, drawn in
            Copenhagen by Andreas Rasmussen. The whole system is on the <Link href="/brand">identity page</Link>.
          </p>
        </div>

        <aside className="col-span-full md:col-span-4 md:col-start-9" aria-label="Mission">
          <p className="rule-t pt-4 text-heading">
            Unite the outdoor ping pong community of the world. Create iconic spots all over it.
          </p>
        </aside>
      </div>
    </>
  );
}

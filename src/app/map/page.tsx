import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { TableMap } from "@/components/TableMap";
import { formatDate } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { site } from "@/site.config";

export const metadata = pageMeta({
  title: "Map",
  description:
    "A map of more than 23,000 places to play ping pong around the world, outdoors and in, from pingpongmap.net by Peter Ulrich.",
  path: "/map",
});

export default function Page() {
  return (
    <>
      <PageIntro title="Map">
        <p>
          More than 23,000 places to play. The dots come from{" "}
          <a href={site.map.url} rel="noopener" className="link">
            {site.map.name}
          </a>{" "}
          by {site.map.author}.
        </p>
      </PageIntro>

      <TableMap />

      <div className="wrap halves">
        <p className="max-w-[34rem] text-small text-steel md:col-start-2">
          Copied on {formatDate(site.map.savedOn)}, and we have not checked the dots ourselves. For photos and the
          newest tables, use {site.map.name}. The ones we write about are under{" "}
          <Link href="/spots" className="link">
            Spots
          </Link>
          .
        </p>
      </div>
    </>
  );
}

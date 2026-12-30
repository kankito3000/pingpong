import Link from "next/link";
import { site, unit } from "@/site.config";
import { DimensionLine } from "./DimensionLine";
import { Mark } from "./Mark";
import { NewsletterForm } from "./NewsletterForm";

const socials = [
  ["Instagram", site.social.instagram && `https://www.instagram.com/${site.social.instagram}`],
  ["TikTok", site.social.tiktok && `https://www.tiktok.com/@${site.social.tiktok}`],
  ["YouTube", site.social.youtube && `https://www.youtube.com/@${site.social.youtube}`],
].filter((s): s is [string, string] => Boolean(s[1]));

export function Footer() {
  return (
    <footer className="mt-[var(--section)]">
      <div className="wrap">
        <div className="rule-t grid-page gap-y-12 pt-8 md:pt-10">
          <div className="col-span-full md:col-span-6">
            <h2 className="mb-6 max-w-[22rem] text-heading">New tables, by email.</h2>
            <NewsletterForm />
          </div>

          <nav aria-label="Footer" className="col-span-2 md:col-span-2 md:col-start-8">
            <ul className="space-y-1.5">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:underline underline-offset-[0.25em] decoration-2">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-3">
            <ul className="space-y-1.5">
              <li>
                <a href={site.map.url} rel="noopener" className="hover:underline underline-offset-[0.25em] decoration-2">
                  {site.map.name}
                </a>
              </li>
              {socials.map(([label, href]) => (
                <li key={label}>
                  <a href={href} rel="noopener" className="hover:underline underline-offset-[0.25em] decoration-2">
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/feed.xml" className="hover:underline underline-offset-[0.25em] decoration-2">
                  RSS
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 md:mt-24">
          <DimensionLine label={`${unit.length} mm`} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pt-5 pb-8 text-small">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-[-0.03em]">
            <Mark className="h-3.5 w-auto" />
            {site.name}
          </Link>
          <p className="text-steel">One unit is one table: 2740 × 1525 mm.</p>
        </div>
      </div>
    </footer>
  );
}

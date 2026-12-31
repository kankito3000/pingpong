import { site } from "@/site.config";
import { NewsletterForm } from "./NewsletterForm";

const links = [
  [site.map.name, site.map.url],
  ["Instagram", site.social.instagram && `https://www.instagram.com/${site.social.instagram}`],
  ["TikTok", site.social.tiktok && `https://www.tiktok.com/@${site.social.tiktok}`],
  ["YouTube", site.social.youtube && `https://www.youtube.com/@${site.social.youtube}`],
  ["RSS", "/feed.xml"],
].filter((l): l is [string, string] => Boolean(l[1]));

export function Footer() {
  return (
    <footer className="wrap mt-[var(--section)] pb-[var(--apart)]">
      <div className="halves">
        <h2 className="text-heading">New tables, by email.</h2>
        <NewsletterForm />
      </div>
      <ul className="mt-[var(--section)] flex flex-wrap gap-x-8 text-small text-steel">
        {links.map(([label, href]) => (
          <li key={label}>
            <a href={href} rel="noopener" className="inline-block py-2 hover:text-ink">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}

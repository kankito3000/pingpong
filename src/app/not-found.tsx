import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/site.config";

export default function NotFound() {
  return (
    <PageIntro title="No table here.">
      <p>This page does not exist, or it moved. Try one of these.</p>
      <ul className="mt-6 space-y-1.5 text-body">
        {site.nav.map((n) => (
          <li key={n.href}>
            <Link href={n.href} className="link">
              {n.label}
            </Link>
          </li>
        ))}
      </ul>
    </PageIntro>
  );
}

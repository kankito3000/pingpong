import Link from "next/link";
import type { Spot } from "@/lib/content";
import { plural } from "@/lib/format";
import { spotStatus } from "@/lib/status";

/* A name you can tap, and one quiet line under it. Space separates the rows, nothing else. */
export function SpotList({ spots }: { spots: Spot[] }) {
  return (
    <ul className="space-y-10">
      {spots.map((s) => (
        <li key={s.href}>
          <Link href={s.href} className="group block">
            <span className="block text-heading decoration-1 underline-offset-[0.2em] group-hover:underline">
              {s.name}
            </span>
            <span className="nums mt-1 block text-small text-steel">
              {[s.district, s.tables && plural(s.tables, "table"), spotStatus(s)].filter(Boolean).join(". ")}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

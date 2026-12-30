import Link from "next/link";
import type { Spot } from "@/lib/content";
import { plural } from "@/lib/format";
import { TablePlan } from "./TablePlan";
import { SpotStatus } from "./Status";

/*
  Spots are listed as rows, not cards: a board you can run your eye down.
  Each row: plan, name, district, tables, net, status.
*/
export function SpotList({ spots }: { spots: Spot[] }) {
  return (
    <ul className="rule-b">
      {spots.map((s) => (
        <li key={s.href} className="rule-t">
          <Link
            href={s.href}
            className="group grid grid-cols-[4.5rem_1fr] items-center gap-x-4 py-4 md:grid-cols-12 md:gap-x-6 md:py-5"
          >
            <span className="block md:col-span-2">
              <TablePlan tables={s.tables} close className="block aspect-table w-full max-w-[8.5rem]" />
            </span>
            <span className="md:col-span-4">
              <span className="block text-subhead underline-offset-[0.2em] decoration-2 group-hover:underline">
                {s.name}
              </span>
              <span className="mt-0.5 block text-small text-steel md:hidden">
                {[s.district, s.tables ? plural(s.tables, "table") : null].filter(Boolean).join(", ")}
              </span>
            </span>
            <span className="hidden text-small text-steel md:col-span-2 md:block">{s.district}</span>
            <span className="nums hidden text-small md:col-span-2 md:block">
              {s.tables ? plural(s.tables, "table") : <span className="text-steel">Count unknown</span>}
            </span>
            <span className="hidden text-small md:col-span-2 md:block md:justify-self-end">
              <SpotStatus status={s.status} checkedOn={s.checkedOn} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

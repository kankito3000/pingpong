"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/site.config";

/*
  The ball marks where you are. It is the only colour on the page,
  so on the home page (where the ball is on the table) no link carries it.
*/
export function Nav() {
  const pathname = usePathname();
  return <NavLinks current={pathname} />;
}

export function NavLinks({ current }: { current?: string }) {
  return (
    <nav aria-label="Main">
      <ul className="flex items-center justify-between gap-x-3 text-small md:justify-end md:gap-x-10">
        {site.nav.map((item) => {
          const active = current === item.href || current?.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="group relative inline-flex items-center py-2"
              >
                {active && <span className="ball absolute -left-3 top-1/2 size-[7px] -translate-y-1/2" />}
                <span className="underline-offset-[0.3em] decoration-1 group-hover:underline">
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

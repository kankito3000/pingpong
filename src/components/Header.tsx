import { Suspense } from "react";
import Link from "next/link";
import { site } from "@/site.config";
import { Mark } from "./Mark";
import { Nav, NavLinks } from "./Nav";

export function Header() {
  return (
    <header className="wrap flex flex-col gap-2 pt-5 pb-3 md:flex-row md:items-center md:justify-between md:pt-7 md:pb-5">
      <Link href="/" className="flex items-center gap-2.5 self-start py-1 md:self-auto" aria-label={`${site.name}, home`}>
        <Mark className="h-[1.15rem] w-auto" />
        <span className="text-[1.125rem] font-semibold leading-none tracking-[-0.035em]">{site.name}</span>
      </Link>
      <Suspense fallback={<NavLinks />}>
        <Nav />
      </Suspense>
    </header>
  );
}

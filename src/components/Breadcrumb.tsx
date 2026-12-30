import Link from "next/link";

export function Breadcrumb({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-small text-steel">
      <ol className="flex flex-wrap gap-x-2">
        {trail.map((t, i) => (
          <li key={t.path} className="flex gap-x-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            <Link href={t.path} className="hover:text-ink hover:underline underline-offset-[0.25em]">
              {t.name}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

import type { Source } from "@/lib/schema";

export function Sources({ sources }: { sources: Source[] }) {
  if (!sources.length) return null;
  return (
    <section aria-labelledby="sources" className="rule-t mt-16 max-w-[40rem] pt-4">
      <h2 id="sources" className="text-small font-medium">
        Sources
      </h2>
      <ul className="mt-2 space-y-1 text-small text-steel">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} rel="noopener" className="link">
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

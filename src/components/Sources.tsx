import type { Source } from "@/lib/schema";
import { Section } from "./PageIntro";

export function Sources({ sources }: { sources: Source[] }) {
  if (!sources.length) return null;
  return (
    <Section id="sources" title="Sources">
      <ul className="space-y-3">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} rel="noopener" className="link">
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

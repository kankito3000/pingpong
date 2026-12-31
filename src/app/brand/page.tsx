import type { Metadata } from "next";
import { Mark } from "@/components/Mark";
import { PageIntro, Section } from "@/components/PageIntro";
import { TablePlan } from "@/components/TablePlan";
import { UnitDrawing } from "@/components/UnitDrawing";
import { plural } from "@/lib/format";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Identity",
  description: `The visual identity of ${site.name}: the unit, the mark, colour, type and the rules for using them.`,
  alternates: { canonical: "/brand" },
  robots: { index: false, follow: false },
};

const colours = [
  { name: "Ground", hex: "#F3F5F4", role: "The page. Nearly all of it.", cls: "bg-ground outline-1 -outline-offset-1 outline-steel" },
  { name: "Ink", hex: "#000000", role: "Words and tables.", cls: "bg-ink" },
  { name: "Steel", hex: "#59605F", role: "The second thing you read.", cls: "bg-steel" },
  { name: "Line", hex: "#FFFFFF", role: "Markings on a black table. Nowhere else.", cls: "bg-line outline-1 -outline-offset-1 outline-steel" },
  { name: "Ball", hex: "#FF5A00", role: "One circle per screen. Never text.", cls: "bg-ball" },
];

const sizes = [
  { name: "Title", cls: "text-title", sample: "Find a table." },
  { name: "Heading", cls: "text-heading", sample: "Parc de la Ciutadella" },
  { name: "Body", cls: "text-body", sample: "Bring a bat you can afford to scratch." },
  { name: "Small", cls: "text-small text-steel", sample: "Ciutat Vella. 4 tables." },
];

const distances = [
  { name: "Close", cls: "h-[var(--close)]", role: "Parts of one thing." },
  { name: "Apart", cls: "h-[var(--apart)]", role: "Two things that belong together." },
  { name: "Section", cls: "h-[var(--section)]", role: "A new subject." },
];

const rules = [
  ["Space separates.", "No rules, boxes, cards or plates. If two things run together, move them apart."],
  ["Split at the net.", "The name of a thing on the left, the thing on the right. Every page, every section."],
  ["One ball per screen.", "It marks where you are, or it sits on the table."],
  ["Every picture is a table.", "Photos are cropped to 2740 × 1525. Real players, natural light, no stock."],
  ["Sentence case.", "No capitals for effect, no labels above headings, no exclamation marks."],
  ["Take one thing away.", "If removing it changes nothing, it was not needed."],
];

export default function Page() {
  return (
    <>
      <PageIntro title="Identity">
        <p>One table in an empty park. That is the whole idea, and these are the few rules that keep it.</p>
      </PageIntro>

      <div className="wrap">
        <UnitDrawing className="mx-auto block w-full max-w-[64rem]" />
      </div>

      <Section title="The unit">
        <p className="max-w-[34rem]">
          A regulation table is 2740 × 1525 mm everywhere in the world, so it is the one thing every outdoor player
          shares. The name, the mark and the shape of every picture come from it.
        </p>
      </Section>

      <Section title="Mark">
        <div className="space-y-[var(--apart)]">
          <span className="flex items-center gap-4">
            <Mark className="h-9 w-auto" />
            <span className="text-[2.25rem] font-semibold leading-none tracking-[-0.035em]">{site.name}</span>
          </span>
          <p className="max-w-[34rem]">
            One table from above, split by its net. The ends of the net stick out past the edges, the way a real one
            does. That is what makes it a ping pong table and not two squares, so never trim it.
          </p>
          <ul className="space-y-3">
            {[
              ["Lockup, SVG", "/brand/lockup.svg"],
              ["Mark, SVG", "/brand/mark.svg"],
              ["Wordmark, SVG", "/brand/wordmark.svg"],
              ["Profile picture, PNG", "/brand/avatar.png"],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} download className="link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="Colour">
        <ul className="space-y-8">
          {colours.map((c) => (
            <li key={c.name} className="flex items-center gap-6">
              <span className={`size-14 shrink-0 rounded-full ${c.cls}`} />
              <span>
                {c.name} <span className="nums text-steel">{c.hex}</span>
                <span className="block text-small text-steel">{c.role}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Type">
        <dl className="space-y-10">
          {sizes.map((s) => (
            <div key={s.name}>
              <dt className="text-small text-steel">{s.name}</dt>
              <dd className={`mt-1 ${s.cls}`}>{s.sample}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-[var(--apart)] max-w-[34rem]">
          Albert Sans, drawn in Copenhagen by Andreas Rasmussen. Regular for reading, medium for names. The wordmark
          alone is semibold.
        </p>
      </Section>

      <Section title="Space">
        <ul className="flex items-end gap-10">
          {distances.map((d) => (
            <li key={d.name} className="flex-1">
              <span className={`block w-px bg-ink ${d.cls}`} />
              <span className="mt-4 block">{d.name}</span>
              <span className="block text-small text-steel">{d.role}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Plans">
        <ul className="space-y-[var(--apart)]">
          {[1, 4, null].map((n) => (
            <li key={String(n)}>
              <TablePlan tables={n} className="block w-full" />
              <p className="nums mt-4 text-small text-steel">
                {n === null ? "Outline: nobody has confirmed the count" : plural(n, "table")}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Rules">
        <ul className="max-w-[34rem] space-y-8">
          {rules.map(([rule, why]) => (
            <li key={rule}>
              <span className="block font-medium">{rule}</span>
              {why}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Voice">
        <p className="max-w-[34rem]">A friend at the table, not a sports shop. Short, warm, a bit dry.</p>
        <dl className="mt-[var(--close)] max-w-[34rem] space-y-4">
          <div>
            <dt className="text-small text-steel">Yes</dt>
            <dd>Carry three balls. A hedge takes one a week.</dd>
          </div>
          <div>
            <dt className="text-small text-steel">No</dt>
            <dd>Elevate your outdoor game with our ultimate ball guide!</dd>
          </div>
        </dl>
      </Section>
    </>
  );
}

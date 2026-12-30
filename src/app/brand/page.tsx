import type { Metadata } from "next";
import { Mark } from "@/components/Mark";
import { PageIntro } from "@/components/PageIntro";
import { TablePlan } from "@/components/TablePlan";
import { UnitDrawing } from "@/components/UnitDrawing";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Identity",
  description: `The visual identity of ${site.name}: the unit, the mark, colour, type and the rules for using them.`,
  alternates: { canonical: "/brand" },
  robots: { index: false, follow: false },
};

const colours = [
  { name: "Zinc", hex: "#E6E9E8", role: "The page. The cool grey of galvanised steel.", cls: "bg-ground" },
  { name: "Line", hex: "#FFFFFF", role: "Rules and plates. The white of table markings.", cls: "bg-line" },
  { name: "Ink", hex: "#000000", role: "Type and tables. Matt black, like a steel top.", cls: "bg-ink" },
  { name: "Steel", hex: "#59605F", role: "Secondary text and captions.", cls: "bg-steel" },
  { name: "Concrete", hex: "#8D9195", role: "Posters and social posts only.", cls: "bg-concrete" },
  { name: "Ball", hex: "#FF5A00", role: "A circle, once per screen. Never text.", cls: "bg-ball" },
];

const scale = [
  { name: "Display", cls: "text-display", sample: "Find a table." },
  { name: "Title", cls: "text-title", sample: "Parc de la Ciutadella" },
  { name: "Heading", cls: "text-heading", sample: "What to carry to a public table" },
  { name: "Subhead", cls: "text-subhead", sample: "Jardins del Mestre Balcells" },
  { name: "Lead", cls: "text-lead", sample: "Four public tables with steel nets, behind the Cascada." },
  { name: "Body", cls: "text-body", sample: "Bring a bat you can afford to scratch. Outdoor tables are steel, concrete or stone." },
  { name: "Small", cls: "text-small text-steel", sample: "Ciutat Vella, 4 tables" },
  { name: "Note", cls: "text-note text-steel", sample: "Plan: 4 tables, drawn to scale." },
];

const rules = [
  ["One ball per screen.", "Orange appears once, as a circle. It marks where you are, or it sits on the table."],
  ["Lines are white.", "Every divider is a 2 px white rule, like the markings on a table. No grey hairlines, no boxes."],
  ["Every frame is a table.", "Photos, plates and swatches use the proportions 2740 × 1525. Crop to it."],
  ["One typeface.", "Albert Sans in three weights: 400 for reading, 500 for headings, 600 for the wordmark."],
  ["Sentence case.", "No capitals for effect, no labels above headings, no exclamation marks."],
  ["Real photos only.", "Natural light, real players, the table in the frame. No stock, ever."],
];

export default function Page() {
  return (
    <>
      <PageIntro title="Identity">
        <p>How {site.name} looks, and the few rules that keep it that way.</p>
      </PageIntro>

      <div className="space-y-[var(--section)]">
        <Block title="The unit">
          <div className="grid-page gap-y-8">
            <div className="col-span-full bg-line md:col-span-8">
              <UnitDrawing className="block w-full" />
            </div>
            <div className="col-span-full max-w-[26rem] space-y-4 md:col-span-4">
              <p className="text-subhead">One regulation table is 2740 × 1525 mm. That is the unit.</p>
              <p>
                The table is the same size everywhere in the world, so it is the one thing every outdoor player
                shares. The name, the mark, the grid and the shape of every picture come from it.
              </p>
              <p className="text-steel">Dimensions in millimetres. The ball is drawn to scale.</p>
            </div>
          </div>
        </Block>

        <Block title="Mark and wordmark">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            <div className="grid aspect-table place-items-center bg-line">
              <Lockup />
            </div>
            <div className="grid aspect-table place-items-center bg-ink text-line">
              <Lockup />
            </div>
            <div className="grid aspect-table place-items-center bg-concrete">
              <Mark className="h-16 w-auto" />
            </div>
          </div>
          <div className="grid-page mt-8 gap-y-6">
            <p className="col-span-full max-w-[34rem] md:col-span-7">
              The mark is one table seen from above, split by its net. The net is the gap between the two halves,
              and its ends stick out past the edges the way a real net does. That overhang is what makes it a
              ping pong table and not two squares, so never trim it.
            </p>
            <ul className="col-span-full space-y-1.5 md:col-span-4 md:col-start-9">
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
        </Block>

        <Block title="Colour">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-6 md:gap-x-6">
            {colours.map((c) => (
              <li key={c.name}>
                <div className={`aspect-table ${c.cls} ${c.name === "Zinc" ? "outline outline-2 -outline-offset-2 outline-line" : ""}`} />
                <p className="mt-3 font-medium">{c.name}</p>
                <p className="nums text-small text-steel">{c.hex}</p>
                <p className="mt-1 text-small">{c.role}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Type">
          <div className="grid-page gap-y-8">
            <div className="col-span-full md:col-span-4">
              <p className="text-subhead">Albert Sans</p>
              <p className="mt-3 max-w-[24rem]">
                Drawn in Copenhagen by Andreas Rasmussen, after the lettering of Scandinavian architects and
                designers. Free to use, and served from this site, not from Google.
              </p>
              <p className="nums mt-6 text-heading">0123456789</p>
              <p className="nums text-heading">2740 × 1525 × 760</p>
            </div>
            <dl className="col-span-full md:col-span-8">
              {scale.map((s) => (
                <div key={s.name} className="rule-t grid grid-cols-[5rem_1fr] items-baseline gap-x-4 py-4 md:grid-cols-[7rem_1fr]">
                  <dt className="text-small text-steel">{s.name}</dt>
                  <dd className={`${s.cls} min-w-0 truncate`}>{s.sample}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Block>

        <Block title="Plans">
          <p className="mb-8 max-w-[34rem]">
            Until a spot has a photo, it gets a plan: its tables, counted and drawn to scale. Outline means the
            count is not confirmed.
          </p>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {[1, 2, 3, 4, 6, 8, 12, null].map((n) => (
              <li key={String(n)}>
                <div className="bg-line">
                  <TablePlan tables={n} className="block aspect-table w-full" />
                </div>
                <p className="nums mt-2 text-small text-steel">{n === null ? "Unknown" : n === 1 ? "1 table" : `${n} tables`}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Rules">
          <ul className="rule-b">
            {rules.map(([rule, why]) => (
              <li key={rule} className="rule-t grid gap-x-6 gap-y-1 py-4 md:grid-cols-12 md:py-5">
                <span className="text-subhead md:col-span-5">{rule}</span>
                <span className="md:col-span-7">{why}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Voice">
          <div className="grid-page gap-y-8">
            <p className="col-span-full text-heading md:col-span-7">
              A friend at the table, not a sports shop. Short, warm, a bit dry.
            </p>
            <dl className="col-span-full space-y-4 md:col-span-4 md:col-start-9">
              <div>
                <dt className="text-small text-steel">Yes</dt>
                <dd>Carry three balls. A hedge takes one a week.</dd>
              </div>
              <div>
                <dt className="text-small text-steel">No</dt>
                <dd>Elevate your outdoor game with our ultimate ball guide!</dd>
              </div>
            </dl>
          </div>
        </Block>
      </div>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="wrap">
      <h2 className="rule-t mb-6 pt-4 text-heading md:mb-10">{title}</h2>
      {children}
    </section>
  );
}

function Lockup() {
  return (
    <span className="flex items-center gap-3">
      <Mark className="h-7 w-auto md:h-8" />
      <span className="text-[1.75rem] font-semibold leading-none tracking-[-0.035em] md:text-[2rem]">{site.name}</span>
    </span>
  );
}

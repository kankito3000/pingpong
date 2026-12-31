"use client";

import { useEffect, useRef, useState } from "react";
import { plural } from "@/lib/format";
import { createTableMap, types, type Bounds, type Picked, type TableMapHandle } from "@/lib/tableMap";

const places: { name: string; bounds: Bounds }[] = [
  { name: "Europe", bounds: [35.5, 61, -10.5, 31] },
  { name: "Barcelona", bounds: [41.34, 41.45, 2.08, 2.25] },
  { name: "Berlin", bounds: [52.4, 52.62, 13.2, 13.6] },
  { name: "Copenhagen", bounds: [55.61, 55.74, 12.45, 12.67] },
  { name: "Tbilisi", bounds: [41.66, 41.8, 44.68, 44.92] },
  { name: "London", bounds: [51.4, 51.6, -0.3, 0.08] },
  { name: "Paris", bounds: [48.81, 48.91, 2.24, 2.43] },
  { name: "World", bounds: [-50, 72, -165, 178] },
];

const number = new Intl.NumberFormat("en-GB");
const count = (n: number, one: string) => `${number.format(n)} ${n === 1 ? one : `${one}s`}`;

/* Every table on pingpongmap.net as a dot. No streets: a dot opens in Google Maps for the way there. */
export function TableMap() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const map = useRef<TableMapHandle>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [flag, setFlag] = useState(0);
  const [picked, setPicked] = useState<Picked | null>(null);
  const [view, setView] = useState({ spots: 0, tables: 0, metres: 0, width: 0 });

  useEffect(() => {
    let gone = false;
    fetch("/map-tables.json")
      .then((r) => {
        if (!r.ok) throw new Error(`map data answered ${r.status}`);
        return r.json() as Promise<number[]>;
      })
      .then((data) => {
        if (gone || !canvas.current) return;
        map.current = createTableMap(canvas.current, data, places[0].bounds, { view: setView, pick: setPicked });
        setState("ready");
      })
      .catch(() => {
        if (!gone) setState("failed");
      });
    return () => {
      gone = true;
      map.current?.destroy();
      map.current = null;
    };
  }, []);

  const ready = state === "ready";
  const kinds = picked && types.filter((t) => t.flag & picked.flags).map((t) => t.label.toLowerCase());

  return (
    <div>
      <div className="wrap flex flex-wrap gap-x-10 gap-y-1 pb-3 text-small">
        <div role="group" aria-label="Show" className="flex flex-wrap gap-x-5">
          {types.map((t) => (
            <button
              key={t.label}
              type="button"
              disabled={!ready}
              aria-pressed={flag === t.flag}
              onClick={() => {
                setFlag(t.flag);
                map.current?.filter(t.flag);
              }}
              className="cursor-pointer py-2 text-steel underline-offset-[0.3em] decoration-2 hover:text-ink aria-pressed:font-medium aria-pressed:text-ink aria-pressed:underline"
            >
              {t.label}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Go to" className="flex flex-wrap gap-x-5">
          {places.map((p) => (
            <button
              key={p.name}
              type="button"
              disabled={!ready}
              onClick={() => map.current?.show(p.bounds)}
              className="cursor-pointer py-2 underline-offset-[0.3em] decoration-2 hover:underline"
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="rule-t rule-b relative h-[68svh] min-h-[22rem]">
        <canvas
          ref={canvas}
          tabIndex={0}
          role="application"
          aria-label="Map of ping pong tables. Arrow keys move, plus and minus zoom, Enter picks the spot nearest the middle."
          className="absolute inset-0 size-full cursor-grab touch-none active:cursor-grabbing"
        />
        {!ready && (
          <p role="status" className="wrap absolute inset-x-0 top-6">
            {state === "loading" ? "Loading the tables." : "The map did not load. Reload the page to try again."}
          </p>
        )}
        {ready && (
          <>
            <div className="nums pointer-events-none absolute bottom-4 left-[var(--gutter)] bg-ground px-2 py-1.5 text-note text-steel">
              <span className="mb-1 block h-[7px] border-2 border-t-0 border-ink" style={{ width: view.width }} />
              {view.metres >= 1000 ? `${number.format(view.metres / 1000)} km` : `${view.metres} m`}
            </div>
            <div className="absolute right-[var(--gutter)] bottom-4 grid gap-1.5">
              {(
                [
                  ["Zoom in", "+", 1.6],
                  ["Zoom out", "−", 1 / 1.6],
                ] as const
              ).map(([label, sign, factor]) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  onClick={() => map.current?.zoom(factor)}
                  className="size-11 cursor-pointer border-2 border-line bg-ground text-subhead"
                >
                  {sign}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="wrap flex flex-wrap justify-between gap-x-10 gap-y-1 pt-4">
        <p role="status">
          {picked ? (
            <>
              {plural(picked.tables, "table")}, {kinds?.join(", ")}.{" "}
              <a
                href={`https://www.google.com/maps?q=${picked.lat},${picked.lon}`}
                target="_blank"
                rel="noopener"
                className="link font-medium"
              >
                Open in Google Maps
              </a>
            </>
          ) : (
            "Drag to move, pinch or scroll to zoom, tap a dot."
          )}
        </p>
        {ready && (
          <p className="nums text-steel">
            {count(view.spots, "spot")}, {count(view.tables, "table")} in view
          </p>
        )}
      </div>
    </div>
  );
}

import { describe, expect, it } from "vitest";
import { getAllArticles, getCities, getSpots, sections } from "@/lib/content";
import { FIELDS } from "@/lib/tableMap";
import { unit } from "@/site.config";
import mapTables from "../public/map-tables.json";

/* These run on `npm test` and catch content mistakes before they reach the site. */

describe("content", () => {
  const cities = getCities();
  const spots = getSpots();
  const articles = getAllArticles();

  it("has at least one city, and every city has spots", () => {
    expect(cities.length).toBeGreaterThan(0);
    for (const c of cities) expect(getSpots(c.slug).length, c.slug).toBeGreaterThan(0);
  });

  it("gives every spot a unique code", () => {
    const codes = spots.map((s) => s.code);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it("only marks a spot as played when it says when", () => {
    for (const s of spots) if (s.status === "checked") expect(s.checkedOn, s.href).toBeTruthy();
  });

  it("lists sources for every spot nobody has played at yet", () => {
    for (const s of spots) if (s.status === "desk") expect(s.sources.length, s.href).toBeGreaterThan(0);
  });

  it("only links to pages that exist", () => {
    const known = new Set([
      "/",
      "/spots",
      "/map",
      "/about",
      "/brand",
      ...sections.map((s) => `/${s}`),
      ...cities.map((c) => `/spots/${c.slug}`),
      ...spots.map((s) => s.href),
      ...articles.map((a) => a.href),
    ]);
    const bodies = [...cities, ...spots, ...articles].map((x) => x.body).join("\n");
    for (const [, href] of bodies.matchAll(/\]\((\/[^)#\s]*)/g)) expect(known.has(href), href).toBe(true);
  });
});

describe("the map data", () => {
  it("holds a position, a table count and type flags for every spot", () => {
    expect(mapTables.length % FIELDS).toBe(0);
    expect(mapTables.length / FIELDS).toBeGreaterThan(20000);
    let bad = 0;
    for (let i = 0; i < mapTables.length; i += FIELDS) {
      const [lat, lon, tables, flags] = mapTables.slice(i, i + FIELDS);
      if (!(Math.abs(lat) < 85 && Math.abs(lon) <= 180 && tables >= 1 && flags >= 1 && flags < 32)) bad++;
    }
    expect(bad).toBe(0);
  });
});

describe("the unit", () => {
  it("is nine by five", () => {
    expect(unit.length / unit.width).toBeCloseTo(9 / 5, 2);
  });
});

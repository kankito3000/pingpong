import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/site.config";

/*
  Share images (the card shown when a link is posted in a chat or on social media).
  One template for every page: concrete grey, the title, the wordmark, one ball.
*/

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const font = (w: 400 | 500) => readFileSync(join(process.cwd(), `src/assets/og/albert-sans-${w}.ttf`));
const regular = font(400);
const medium = font(500);

const INK = "#000000";
const GROUND = "#e6e9e8";
const BALL = "#ff5a00";

export function ogImage({ title, note }: { title: string; note?: string }) {
  const size = title.length > 46 ? 68 : title.length > 28 ? 84 : 104;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: GROUND,
          color: INK,
          padding: 64,
          fontFamily: "Albert Sans",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="50" height="35" viewBox="0 0 40 28">
              <rect x="0" y="4" width="18.8" height="20" fill={INK} />
              <rect x="21.2" y="4" width="18.8" height="20" fill={INK} />
              <rect x="18.8" y="0" width="2.4" height="3.2" fill={INK} />
              <rect x="18.8" y="24.8" width="2.4" height="3.2" fill={INK} />
            </svg>
            <div style={{ fontSize: 34, fontWeight: 500, letterSpacing: -1.2 }}>{site.name}</div>
          </div>
          <div style={{ width: 30, height: 30, borderRadius: 30, background: BALL }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: size,
              fontWeight: 500,
              lineHeight: 0.98,
              letterSpacing: -size * 0.045,
              maxWidth: 1000,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {title.split("\n").map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
          {note && <div style={{ fontSize: 32, fontWeight: 400, letterSpacing: -0.6 }}>{note}</div>}
        </div>

        <div style={{ display: "flex", alignItems: "center", fontSize: 22, color: "#59605f" }}>
          <div style={{ width: 2, height: 22, background: INK }} />
          <div style={{ flex: 1, height: 2, background: INK }} />
          <div style={{ padding: "0 18px" }}>2740 mm</div>
          <div style={{ flex: 1, height: 2, background: INK }} />
          <div style={{ width: 2, height: 22, background: INK }} />
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Albert Sans", data: regular, weight: 400, style: "normal" },
        { name: "Albert Sans", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}

import { unit } from "@/site.config";

/*
  A plan drawing of a spot: its tables seen from above, to scale, straight on the page.

  It is a pictogram, not a survey. It shows how many tables there are, not where they stand.
  When a spot has no count yet, one table is drawn in outline.
*/

const L = unit.length;
const W = unit.width;
const OVER = unit.netOverhang;
const GROUND = 2740 * 4; // 11 m of open ground across

function Table({ x, y, upright, ghost }: { x: number; y: number; upright: boolean; ghost: boolean }) {
  const w = upright ? W : L;
  const h = upright ? L : W;
  const net = upright
    ? { x1: x - OVER, y1: y + h / 2, x2: x + w + OVER, y2: y + h / 2 }
    : { x1: x + w / 2, y1: y - OVER, x2: x + w / 2, y2: y + h + OVER };
  const centre = upright
    ? { x1: x + w / 2, y1: y, x2: x + w / 2, y2: y + h }
    : { x1: x, y1: y + h / 2, x2: x + w, y2: y + h / 2 };
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={ghost ? "none" : "var(--color-ink)"}
        stroke="var(--color-ink)"
        strokeWidth={ghost ? 40 : 0}
        strokeDasharray={ghost ? "160 120" : undefined}
      />
      {!ghost && <line {...centre} stroke="var(--color-line)" strokeWidth={24} />}
      {/* The net: white where it crosses the table, black where it overhangs. */}
      <line {...net} stroke="var(--color-ink)" strokeWidth={46} />
      {!ghost && (
        <line
          {...(upright
            ? { x1: x, y1: net.y1, x2: x + w, y2: net.y2 }
            : { x1: net.x1, y1: y, x2: net.x2, y2: y + h })}
          stroke="var(--color-line)"
          strokeWidth={46}
        />
      )}
    </g>
  );
}

export function TablePlan({ tables, className }: { tables: number | null; className?: string }) {
  const ghost = tables === null;
  const n = Math.min(tables ?? 1, 12);
  // Three or more tables stand side by side, end-on, the way parks usually set them out.
  const upright = n >= 3;
  const perRow = n > 6 ? Math.ceil(n / 2) : n;
  const rows = Math.ceil(n / perRow);
  const tw = upright ? W : L;
  const th = upright ? L : W;
  const gapX = upright ? 1300 : 1700;
  const gapY = 1500;

  const blockW = perRow * tw + (perRow - 1) * gapX;
  const blockH = rows * th + (rows - 1) * gapY;
  // The ground stays the same size, so a table is the same size on every page until a spot needs more room.
  const vbW = Math.max(GROUND, blockW + 2 * OVER);
  const vbH = blockH + 2 * OVER + 80;

  const items = Array.from({ length: n }, (_, i) => {
    const row = Math.floor(i / perRow);
    return { x: OVER + (i % perRow) * (tw + gapX), y: OVER + 40 + row * (th + gapY) };
  });

  return (
    <svg
      viewBox={`0 0 ${vbW} ${vbH}`}
      className={className}
      role="img"
      aria-label={ghost ? "Table count not known yet" : `${n} ${n === 1 ? "table" : "tables"}, seen from above`}
    >
      {items.map((p, i) => (
        <Table key={i} x={p.x} y={p.y} upright={upright} ghost={ghost} />
      ))}
    </svg>
  );
}

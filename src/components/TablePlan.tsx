import { unit } from "@/site.config";

/*
  A plan drawing of a spot: its tables seen from above, drawn to the unit's proportions
  inside a frame that is itself table-shaped (2740 × 1525).

  It is a pictogram, not a survey. It shows how many tables there are, not where they stand.
  When a spot has no count yet, one table is drawn in outline.
*/

const L = unit.length;
const W = unit.width;
const OVER = unit.netOverhang;
const FRAME = { w: 2740 * 5, h: 1525 * 5 }; // 13.7 m × 7.6 m of ground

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

export function TablePlan({
  tables,
  className,
  title,
  close = false,
}: {
  tables: number | null;
  className?: string;
  title?: string;
  /** Draw the tables larger, for small sizes such as list rows. */
  close?: boolean;
}) {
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
  // Fit the block into the frame with air around it.
  const scale = close
    ? Math.min((FRAME.w * 0.96) / blockW, (FRAME.h * 0.8) / blockH, 2.1)
    : Math.min((FRAME.w * 0.74) / blockW, (FRAME.h * 0.6) / blockH, 1);
  const vbW = FRAME.w / scale;
  const vbH = FRAME.h / scale;
  // In lists the plan starts at the left edge so rows line up; on a plate it is centred.
  const x0 = close ? OVER : (vbW - blockW) / 2;
  const y0 = (vbH - blockH) / 2;

  const items = Array.from({ length: n }, (_, i) => {
    const row = Math.floor(i / perRow);
    const col = i % perRow;
    const inRow = row === rows - 1 ? n - perRow * (rows - 1) : perRow;
    const rowW = inRow * tw + (inRow - 1) * gapX;
    return {
      x: x0 + (blockW - rowW) / 2 + col * (tw + gapX),
      y: y0 + row * (th + gapY),
    };
  });

  return (
    <svg
      viewBox={`0 0 ${vbW} ${vbH}`}
      className={className}
      role="img"
      aria-label={title ?? (ghost ? "Table count not known yet" : `${n} ${n === 1 ? "table" : "tables"}, seen from above`)}
      preserveAspectRatio={close ? "xMinYMid meet" : "xMidYMid meet"}
    >
      {items.map((p, i) => (
        <Table key={i} x={p.x} y={p.y} upright={upright} ghost={ghost} />
      ))}
    </svg>
  );
}

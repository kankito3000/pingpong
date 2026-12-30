import { unit } from "@/site.config";

/*
  The unit, drawn as a plan with its dimensions: the one technical drawing on the site.
  Everything is in millimetres; the SVG's user units are millimetres too.
*/
export function UnitDrawing({ className }: { className?: string }) {
  const L = unit.length;
  const W = unit.width;
  const O = unit.netOverhang;
  const x0 = 560;
  const y0 = 430;
  const vbW = x0 + L + 560;
  const vbH = y0 + W + 620;
  const hair = { stroke: "var(--color-ink)", strokeWidth: 1.25, vectorEffect: "non-scaling-stroke" as const };
  // Sizes are in drawing units (millimetres). Phones get larger figures so they stay readable.
  const label = { fill: "var(--color-steel)", className: "nums text-[130px] md:text-[78px]" };

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} className={className} role="img" aria-labelledby="unit-title">
      <title id="unit-title">
        One table from above: 2740 millimetres long, 1525 wide, with a net that overhangs each side by 152.5.
      </title>

      {/* table */}
      <rect x={x0} y={y0} width={L} height={W} fill="var(--color-ink)" />
      <rect
        x={x0 + 10}
        y={y0 + 10}
        width={L - 20}
        height={W - 20}
        fill="none"
        stroke="var(--color-line)"
        strokeWidth={unit.edgeLine}
      />
      <line x1={x0} y1={y0 + W / 2} x2={x0 + L} y2={y0 + W / 2} stroke="var(--color-line)" strokeWidth={6} />
      {/* net */}
      <line x1={x0 + L / 2} y1={y0 - O} x2={x0 + L / 2} y2={y0 + W + O} stroke="var(--color-ink)" strokeWidth={14} />
      <line
        x1={x0 + L / 2}
        y1={y0}
        x2={x0 + L / 2}
        y2={y0 + W}
        stroke="var(--color-line)"
        strokeWidth={14}
        strokeDasharray="34 22"
      />
      {/* ball, to scale */}
      <circle cx={x0 + L * 0.79} cy={y0 + W * 0.3} r={unit.ball / 2} fill="var(--color-ball)" />

      {/* length */}
      <g>
        <line x1={x0} y1={y0 + W + 330} x2={x0 + L} y2={y0 + W + 330} {...hair} />
        <line x1={x0} y1={y0 + W + 280} x2={x0} y2={y0 + W + 380} {...hair} />
        <line x1={x0 + L} y1={y0 + W + 280} x2={x0 + L} y2={y0 + W + 380} {...hair} />
        <text x={x0 + L / 2} y={y0 + W + 450} textAnchor="middle" {...label}>
          2740
        </text>
      </g>
      {/* width */}
      <g>
        <line x1={x0 - 250} y1={y0} x2={x0 - 250} y2={y0 + W} {...hair} />
        <line x1={x0 - 300} y1={y0} x2={x0 - 200} y2={y0} {...hair} />
        <line x1={x0 - 300} y1={y0 + W} x2={x0 - 200} y2={y0 + W} {...hair} />
        <text x={x0 - 330} y={y0 + W / 2} textAnchor="middle" transform={`rotate(-90 ${x0 - 330} ${y0 + W / 2})`} {...label}>
          1525
        </text>
      </g>
      {/* net overhang */}
      <g>
        <line x1={x0 + L / 2 + 150} y1={y0 - O} x2={x0 + L / 2 + 150} y2={y0} {...hair} />
        <line x1={x0 + L / 2 + 110} y1={y0 - O} x2={x0 + L / 2 + 190} y2={y0 - O} {...hair} />
        <line x1={x0 + L / 2 + 110} y1={y0} x2={x0 + L / 2 + 190} y2={y0} {...hair} />
        <text x={x0 + L / 2 + 230} y={y0 - O / 2 + 26} {...label}>
          152.5
        </text>
      </g>
      {/* ball */}
      <text x={x0 + L * 0.79 + 70} y={y0 + W * 0.3 + 26} fill="var(--color-line)" className="nums text-[130px] md:text-[78px]">
        40
      </text>
    </svg>
  );
}

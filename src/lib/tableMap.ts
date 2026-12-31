/*
  The map's drawing and gestures, on a plain canvas. TableMap.tsx owns the buttons and the words.
  Data is one flat list: latitude, longitude, tables, type flags, repeated for every spot.
*/
export const FIELDS = 4;

export const types = [
  { label: "All", flag: 0 },
  { label: "Outdoor", flag: 1 },
  { label: "Indoor", flag: 2 },
  { label: "Lit", flag: 4 },
  { label: "Bar", flag: 8 },
  { label: "Club", flag: 16 },
] as const;

/** South, north, west, east. */
export type Bounds = readonly [number, number, number, number];

export type Picked = { lat: number; lon: number; tables: number; flags: number };

export type TableMapHandle = {
  show: (bounds: Bounds) => void;
  zoom: (factor: number) => void;
  filter: (flag: number) => void;
  destroy: () => void;
};

const mercatorX = (lon: number) => (lon + 180) / 360;
const mercatorY = (lat: number) => {
  const s = Math.sin((lat * Math.PI) / 180);
  return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI);
};
const latitude = (y: number) => (Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180) / Math.PI;

const EARTH = 40075016.7; // metres round the equator

/** The longest 1, 2 or 5 step that fits in 140 pixels. */
function scaleStep(metresPerPixel: number) {
  let best = 1;
  for (let step = 1; step < 1e8; step *= 10) {
    for (const m of [step, step * 2, step * 5]) if (m / metresPerPixel <= 140) best = m;
  }
  return best;
}

export function createTableMap(
  canvas: HTMLCanvasElement,
  data: number[],
  start: Bounds,
  on: {
    view: (v: { spots: number; tables: number; metres: number; width: number }) => void;
    pick: (p: Picked | null) => void;
  },
): TableMapHandle {
  const ctx = canvas.getContext("2d")!;
  const n = data.length / FIELDS;
  const X = new Float64Array(n);
  const Y = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    X[i] = mercatorX(data[i * FIELDS + 1]);
    Y[i] = mercatorY(data[i * FIELDS]);
  }

  const css = getComputedStyle(canvas);
  const ink = css.getPropertyValue("--color-ink");
  const ground = css.getPropertyValue("--color-ground");
  const steel = css.getPropertyValue("--color-steel");
  const font = `500 12px ${css.fontFamily}`;

  let W = 0;
  let H = 0;
  let cx = 0.5;
  let cy = 0.35;
  let scale = 1000; // pixels for the whole world's width
  let mask = 0;
  let selected = -1;
  let frame = 0;

  const level = () => Math.log2(scale / 256);
  const dot = () => Math.max(0.8, Math.min(6, 0.9 + (level() - 4) * 0.32));
  const hidden = (i: number) => mask !== 0 && !(data[i * FIELDS + 3] & mask);
  const px = (i: number) => (X[i] - cx) * scale + W / 2;
  const py = (i: number) => (Y[i] - cy) * scale + H / 2;

  function clamp() {
    scale = Math.max(Math.min(W, H * 2) * 0.9, Math.min(256 * 2 ** 19, scale));
    cx = Math.max(0, Math.min(1, cx));
    cy = Math.max(0.05, Math.min(0.95, cy));
  }

  function draw() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function circle(x: number, y: number, r: number, colour: string) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function paint() {
    frame = 0;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const r = dot();
    const small = r < 1.7;
    const labels = level() >= 13.5;
    let spots = 0;
    let tables = 0;
    ctx.font = font;
    ctx.textBaseline = "middle";
    ctx.globalAlpha = small ? Math.max(0.5, Math.min(1, 0.5 + (level() - 4) * 0.12)) : 1;
    ctx.fillStyle = ink;
    for (let i = 0; i < n; i++) {
      if (hidden(i)) continue;
      const x = px(i);
      const y = py(i);
      if (x < -r || y < -r || x > W + r || y > H + r) continue;
      const count = data[i * FIELDS + 2];
      spots++;
      tables += count;
      if (small) {
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        continue;
      }
      circle(x, y, r + 1, ground);
      circle(x, y, r, ink);
      if (labels && count > 1) {
        ctx.fillStyle = steel;
        ctx.fillText(`${count} tables`, x + r + 8, y + 1);
      }
    }
    ctx.globalAlpha = 1;
    if (selected >= 0) {
      // A ring, not a ball: the navigation already carries the one ball on this screen.
      const x = px(selected);
      const y = py(selected);
      circle(x, y, r + 7, ink);
      circle(x, y, r + 4, ground);
      circle(x, y, r + 1, ink);
    }
    const metresPerPixel = (EARTH * Math.cos((latitude(cy) * Math.PI) / 180)) / scale;
    const metres = scaleStep(metresPerPixel);
    on.view({ spots, tables, metres, width: metres / metresPerPixel });
  }

  function show([south, north, west, east]: Bounds) {
    const x0 = mercatorX(west);
    const x1 = mercatorX(east);
    const y0 = mercatorY(north);
    const y1 = mercatorY(south);
    cx = (x0 + x1) / 2;
    cy = (y0 + y1) / 2;
    scale = Math.min(W / (x1 - x0), H / (y1 - y0)) * 0.94;
    clamp();
    draw();
  }

  /** Zoom so that the point under (x, y) stays where it is. */
  function zoomAt(factor: number, x: number, y: number) {
    const wx = cx + (x - W / 2) / scale;
    const wy = cy + (y - H / 2) / scale;
    scale *= factor;
    clamp();
    cx = wx - (x - W / 2) / scale;
    cy = wy - (y - H / 2) / scale;
    clamp();
    draw();
  }

  function select(i: number) {
    selected = i;
    const o = i * FIELDS;
    on.pick(i < 0 ? null : { lat: data[o], lon: data[o + 1], tables: data[o + 2], flags: data[o + 3] });
    draw();
  }

  function pickAt(x: number, y: number, reach = Math.max(14, dot() + 6)) {
    let best = -1;
    let nearest = reach ** 2;
    for (let i = 0; i < n; i++) {
      if (hidden(i)) continue;
      const d = (px(i) - x) ** 2 + (py(i) - y) ** 2;
      if (d < nearest) {
        nearest = d;
        best = i;
      }
    }
    select(best);
  }

  const events = new AbortController();
  const { signal } = events;
  const fingers = new Map<number, [number, number]>();
  let moved = 0;

  canvas.addEventListener(
    "pointerdown",
    (e) => {
      canvas.setPointerCapture(e.pointerId);
      if (!fingers.size) moved = 0;
      fingers.set(e.pointerId, [e.offsetX, e.offsetY]);
    },
    { signal },
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      const from = fingers.get(e.pointerId);
      if (!from) return;
      const other = [...fingers].find(([id]) => id !== e.pointerId)?.[1];
      const dx = e.offsetX - from[0];
      const dy = e.offsetY - from[1];
      moved += Math.abs(dx) + Math.abs(dy);
      fingers.set(e.pointerId, [e.offsetX, e.offsetY]);
      if (other) {
        const before = Math.hypot(from[0] - other[0], from[1] - other[1]);
        const after = Math.hypot(e.offsetX - other[0], e.offsetY - other[1]);
        if (before && after) zoomAt(after / before, (e.offsetX + other[0]) / 2, (e.offsetY + other[1]) / 2);
      } else {
        cx -= dx / scale;
        cy -= dy / scale;
        clamp();
        draw();
      }
    },
    { signal },
  );
  const lift = (e: PointerEvent) => {
    if (!fingers.delete(e.pointerId)) return;
    if (!fingers.size && moved < 6 && e.type === "pointerup") pickAt(e.offsetX, e.offsetY);
  };
  canvas.addEventListener("pointerup", lift, { signal });
  canvas.addEventListener("pointercancel", lift, { signal });
  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)), e.offsetX, e.offsetY);
    },
    { passive: false, signal },
  );
  canvas.addEventListener(
    "keydown",
    (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const step = 80 / scale;
      if (e.key === "ArrowLeft") cx -= step;
      else if (e.key === "ArrowRight") cx += step;
      else if (e.key === "ArrowUp") cy -= step;
      else if (e.key === "ArrowDown") cy += step;
      else if (e.key === "+" || e.key === "=") zoomAt(1.6, W / 2, H / 2);
      else if (e.key === "-") zoomAt(1 / 1.6, W / 2, H / 2);
      else if (e.key === "Enter") pickAt(W / 2, H / 2, Math.min(W, H) / 2);
      else if (e.key === "Escape") select(-1);
      else return;
      e.preventDefault();
      clamp();
      draw();
    },
    { signal },
  );

  const resize = new ResizeObserver(() => {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const first = !W;
    const dpr = window.devicePixelRatio || 1;
    W = box.width;
    H = box.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    if (first) show(start);
    else {
      clamp();
      draw();
    }
  });
  resize.observe(canvas);

  return {
    show,
    zoom: (factor) => zoomAt(factor, W / 2, H / 2),
    filter(flag) {
      mask = flag;
      if (selected >= 0 && hidden(selected)) select(-1);
      draw();
    },
    destroy() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      events.abort();
    },
  };
}

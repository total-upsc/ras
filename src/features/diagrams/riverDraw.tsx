import { useEffect, useState } from "react";
import { INDIA_STATES, RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { INDIA_FRAME } from "@/content/geo/maps.generated";
import { project } from "@/content/geo/types";
import { RIVER_LINES, type Pt, type StopKind } from "@/content/geo/rivers";

export const P = (p: readonly [number, number]): Pt => project(RAJ_FRAME, p[0], p[1]);
export const riverPoints = (name: string): Pt[] => RIVER_LINES[name]!.pts.map(P);
export const toLine = (pts: Pt[]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

// other states, moved from the India map onto the Rajasthan map
const kx = (RAJ_FRAME.k * RAJ_FRAME.scale) / (INDIA_FRAME.k * INDIA_FRAME.scale);
const ky = RAJ_FRAME.scale / INDIA_FRAME.scale;
const [ox, oy] = P([INDIA_FRAME.lon0, INDIA_FRAME.lat1]);

// plain land behind the maps (Pakistan and small gaps), so only real sea is blue
const box = (lon0: number, lat0: number, lon1: number, lat1: number) => {
  const [[x0, y1], [x1, y0]] = [P([lon0, lat0]), P([lon1, lat1])];
  return { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
};
const DRY = [box(60, 24.2, 95, 38), box(73.1, 15, 95, 24.3)];

/** Rajasthan with its neighbours behind it. `u` keeps lines the same thickness when zoomed. */
export function Land({ u = 1, neighbours = true }: { u?: number; neighbours?: boolean }) {
  return (
    <g pointerEvents="none">
      {neighbours && DRY.map((b, i) => <rect key={i} {...b} fill="var(--surface-2)" />)}
      {neighbours && (
        <g transform={`matrix(${kx},0,0,${ky},${ox},${oy})`}>
          {INDIA_STATES.filter((s) => s.name !== "Rajasthan").map((s) => (
            <path key={s.name} d={s.d} fill="var(--surface-2)" stroke="var(--line)" strokeWidth={(1.2 * u) / kx} />
          ))}
        </g>
      )}
      {RAJ_DISTRICTS.map((d) => (
        <path key={d.name} d={d.d} fill="var(--land)" stroke="var(--surface)" strokeWidth={u} />
      ))}
    </g>
  );
}

export const KIND: Record<StopKind, [string, string]> = {
  origin: ["Source", "#8a5a2b"],
  town: ["Place", "var(--ink)"],
  dam: ["Dam", "#5b6fd6"],
  sangam: ["Sangam", "#d1495b"],
  fall: ["Waterfall", "#2f9fc7"],
  site: ["Old site", "#b0752a"],
  lake: ["Lake", "#2f86c7"],
  end: ["River ends", "var(--ink)"],
};

export function StopMark({ kind, x, y, r }: { kind: StopKind; x: number; y: number; r: number }) {
  const c = KIND[kind][1];
  const line = { stroke: "var(--surface)", strokeWidth: r * 0.28 };
  if (kind === "origin") return <path d={`M${x - r},${y + r * 0.8} L${x},${y - r} L${x + r},${y + r * 0.8}Z`} fill={c} {...line} />;
  if (kind === "dam") return <rect x={x - r * 0.8} y={y - r * 0.8} width={r * 1.6} height={r * 1.6} fill={c} {...line} />;
  if (kind === "site") return <path d={`M${x},${y - r} L${x + r},${y} L${x},${y + r} L${x - r},${y}Z`} fill={c} {...line} />;
  if (kind === "lake") return <ellipse cx={x} cy={y} rx={r * 1.3} ry={r * 0.8} fill={c} {...line} />;
  if (kind === "sangam")
    return (
      <>
        <circle cx={x} cy={y} r={r} fill="var(--surface)" stroke={c} strokeWidth={r * 0.45} />
        <circle cx={x} cy={y} r={r * 0.35} fill={c} />
      </>
    );
  if (kind === "end")
    return (
      <>
        <circle cx={x} cy={y} r={r} fill="var(--surface)" stroke={c} strokeWidth={r * 0.2} />
        <path
          d={`M${x - r * 0.45},${y - r * 0.45} L${x + r * 0.45},${y + r * 0.45} M${x + r * 0.45},${y - r * 0.45} L${x - r * 0.45},${y + r * 0.45}`}
          stroke={c}
          strokeWidth={r * 0.35}
        />
      </>
    );
  return <circle cx={x} cy={y} r={r * 0.8} fill={c} {...line} />;
}

const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** Nearest place on a line: how far away, how far along (0-1), and the line from there on. */
export function nearest(line: Pt[], p: Pt): { d: number; t: number; at: Pt; rest: Pt[] } {
  let best = { d: Infinity, s: 0, i: 0, at: line[0]! };
  let run = 0;
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1]!, line[i]!];
    const len = dist(a, b) || 1e-9;
    const f = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / len ** 2));
    const at: Pt = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    const d = dist(at, p);
    if (d < best.d) best = { d, s: run + len * f, i, at };
    run += len;
  }
  return { d: best.d, t: run ? best.s / run : 0, at: best.at, rest: [best.at, ...line.slice(best.i)] };
}

/** The first part of a line, up to t (0-1). */
export function upTo(line: Pt[], t: number): Pt[] {
  let total = 0;
  for (let i = 1; i < line.length; i++) total += dist(line[i - 1]!, line[i]!);
  let left = total * t;
  const out: Pt[] = [line[0]!];
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1]!, line[i]!];
    const len = dist(a, b);
    if (len >= left) {
      const f = len ? left / len : 0;
      out.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
      break;
    }
    left -= len;
    out.push(b);
  }
  return out;
}

/** Moves smoothly to the target value (jumps when the user prefers less motion). */
export function useGlide(target: number, ms: number): number {
  const [v, setV] = useState(target);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.hidden) {
      setV(target);
      return;
    }
    let raf = 0;
    let from: number | null = null;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - t0) / ms));
      const e = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
      setV((old) => {
        from ??= old;
        return from + (target - from) * e;
      });
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

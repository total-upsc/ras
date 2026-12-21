import { useMemo, useState } from "react";
import { RAJ_DISTRICTS } from "@/content/geo/maps.generated";
import { DiagramFrame, type DiagramProps } from "./Frame";

// map name -> [exam name, shape]
const SHAPES: [string, string, string][] = [
  ["Hanumangarh", "Hanumangarh", "Sofa / chair"],
  ["Sikar", "Sikar", "Bowl / crescent"],
  ["Karauli", "Karauli", "Duck"],
  ["Dausa", "Dausa", "Bow"],
  ["Chittaurgarh", "Chittorgarh", "Horse-shoe"],
  ["Tonk", "Tonk", "Square"],
  ["Bhilwara", "Bhilwara", "Rectangle"],
  ["Rajsamand", "Rajsamand", "Tilak / water-drop"],
];

/** Bounding box of an SVG path made of M/L commands. */
function bbox(d: string) {
  const nums = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
  const xs = nums.filter((_, i) => i % 2 === 0);
  const ys = nums.filter((_, i) => i % 2 === 1);
  const x0 = Math.min(...xs);
  const y0 = Math.min(...ys);
  const w = Math.max(...xs) - x0;
  const h = Math.max(...ys) - y0;
  const pad = Math.max(w, h) * 0.08;
  return `${x0 - pad} ${y0 - pad} ${w + 2 * pad} ${h + 2 * pad}`;
}

/** Real district outlines as flip cards: look at the shape, say the district, tap to check. */
export default function DistrictShapes({ props }: DiagramProps) {
  const cards = useMemo(
    () =>
      SHAPES.map(([key, name, shape]) => {
        const d = RAJ_DISTRICTS.find((x) => x.name === key);
        return d ? { key, name, shape, d: d.d, view: bbox(d.d) } : null;
      }).filter((x) => x !== null),
    [],
  );
  const focus = props?.show as string | undefined;
  const [open, setOpen] = useState<Set<string>>(() => new Set(focus ? [focus] : []));
  const shown = focus ? cards.filter((c) => c.key === focus) : cards;

  const toggle = (k: string) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });

  return (
    <DiagramFrame
      title="Shapes of districts"
      hint={focus ? undefined : "Name it, then tap"}
      controls={
        !focus && (
          <div className="row">
            <button type="button" className="btn small" onClick={() => setOpen(new Set(cards.map((c) => c.key)))}>
              Show all
            </button>
            <button type="button" className="btn small" onClick={() => setOpen(new Set())}>
              Hide all
            </button>
          </div>
        )
      }
      info={<span className="muted">Real borders (old district map). Rajasthan itself: a rhombus / kite - T.H. Hendley.</span>}
    >
      <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill, minmax(${focus ? 220 : 120}px, 1fr))`, gap: 10 }}>
        {shown.map((c) => {
          const on = open.has(c.key);
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => toggle(c.key)}
              className="card"
              style={{ padding: 8, cursor: "pointer", boxShadow: "none", borderColor: on ? "var(--accent)" : undefined }}
              aria-label={on ? `${c.name}: ${c.shape}` : "Hidden district - tap to reveal"}
            >
              <svg viewBox={c.view} style={{ width: "100%", height: focus ? 180 : 90 }}>
                <path d={c.d} fill={on ? "var(--accent)" : "var(--ink-3)"} opacity={on ? 0.85 : 0.6} />
              </svg>
              <div style={{ fontWeight: 700, minHeight: 22 }}>{on ? c.name : "?"}</div>
              <div className="faint" style={{ minHeight: 20 }}>
                {on ? c.shape : "tap to reveal"}
              </div>
            </button>
          );
        })}
      </div>
    </DiagramFrame>
  );
}

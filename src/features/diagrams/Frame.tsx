import type { ReactNode } from "react";

export interface DiagramProps {
  /** per-use options from the content (e.g. which layer to open on) */
  props?: Record<string, unknown>;
}

/** Shared chrome for every diagram: title, controls, the picture, an info line. */
export function DiagramFrame(p: { title: string; hint?: string; controls?: ReactNode; info?: ReactNode; children: ReactNode }) {
  return (
    <figure className="diagram" style={{ margin: 0 }}>
      <div className="diagram-head">
        <span className="diagram-title">{p.title}</span>
        {p.hint && <span className="diagram-hint">{p.hint}</span>}
        <span className="spacer" />
        {p.controls}
      </div>
      {p.children}
      {p.info !== undefined && (
        <div className="diagram-info" aria-live="polite">
          {p.info}
        </div>
      )}
    </figure>
  );
}

export function Seg<T extends string>(p: { value: T; options: [T, string][]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="seg" role="group" aria-label={p.label}>
      {p.options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={p.value === v} onClick={() => p.onChange(v)}>
          {text}
        </button>
      ))}
    </div>
  );
}

/** Small compass so every map/section shows which way is north / west. */
export function Compass({ x, y, size = 22 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x},${y})`} aria-hidden>
      <circle r={size} fill="var(--surface)" stroke="var(--line)" />
      <path d={`M0,${-size + 4} L5,0 L0,-3 L-5,0Z`} fill="var(--accent)" />
      <path d={`M0,${size - 4} L5,0 L0,3 L-5,0Z`} fill="var(--ink-3)" />
      <text y={-size - 4} textAnchor="middle" className="svg-small" style={{ fontWeight: 700 }}>
        N
      </text>
    </g>
  );
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));

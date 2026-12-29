import { useSyncExternalStore, type ReactNode } from "react";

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
  const phone = usePhone();
  // On a phone the N goes inside the circle, big enough to read.
  if (phone)
    return (
      <g transform={`translate(${x},${y})`} aria-hidden>
        <circle r={24} fill="var(--surface)" stroke="var(--line)" />
        <path d="M0,-21 L8,-7 L-8,-7Z" fill="var(--accent)" />
        <text y={14} textAnchor="middle" className="svg-small" style={{ fontWeight: 700, fontSize: 22 }}>
          N
        </text>
      </g>
    );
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

const PHONE = "(max-width: 640px)";
const watchPhone = (cb: () => void) => {
  const m = window.matchMedia(PHONE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
/** True on phone-width screens, where a map cannot show every name at a readable size. */
export const usePhone = () =>
  useSyncExternalStore(
    watchPhone,
    () => window.matchMedia(PHONE).matches,
    () => false,
  );

/** One big label for the chosen place on a phone map, kept inside the picture. */
export function PhoneLabel(p: { x: number; y: number; text: string; left: number; right: number }) {
  const size = ((p.right - p.left) / 310) * 12;
  const half = (p.text.length * size * 0.6) / 2;
  const x = Math.max(p.left + half, Math.min(p.right - half, p.x));
  return (
    <text x={x} y={p.y - size * 0.8} textAnchor="middle" className="svg-label" pointerEvents="none" style={{ fontSize: size, strokeWidth: size / 4 }}>
      {p.text}
    </text>
  );
}

/** The names under a map, with an optional colour key. Tap one to find it on the map. */
export function PickChips<T extends string>(p: { items: [T, string][]; value: T | null; onPick: (v: T | null) => void; colors?: string[] }) {
  return (
    <div className="row" style={{ gap: 6, marginTop: 8 }}>
      {p.items.map(([v, text], i) => (
        <button key={v} type="button" className="chip" aria-pressed={p.value === v} onClick={() => p.onPick(p.value === v ? null : v)}>
          {p.colors && (
            <span aria-hidden style={{ width: 10, height: 10, borderRadius: 3, background: p.colors[i], display: "inline-block", marginRight: 6 }} />
          )}
          {text}
        </button>
      ))}
    </div>
  );
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));

import type { Figure } from "@/content/figures";

/** One line figure, with some of its shapes filled in. */
export function FigureSvg(p: { f: Figure; lit?: string[]; label: string; small?: boolean }) {
  const { f } = p;
  const pad = p.small ? 8 : 12;
  const [w, h] = p.small ? [f.width, f.height] : [300, 200];
  const x = (f.width - w) / 2 - pad;
  const y = (f.height - h) / 2 - pad;
  return (
    <svg
      viewBox={`${x} ${y} ${w + pad * 2} ${h + pad * 2}`}
      role="img"
      aria-label={p.label}
      style={p.small ? { height: 62 } : { borderRadius: 10, background: "var(--surface-2)", maxHeight: 340 }}
    >
      {p.lit?.map((pts, i) => (
        <polygon key={i} points={pts} fill="var(--accent)" fillOpacity={0.75} />
      ))}
      {f.circle && <circle cx={f.circle[0]} cy={f.circle[1]} r={f.circle[2]} fill="none" stroke="var(--ink-3)" strokeWidth={p.small ? 2 : 1.2} />}
      {f.lines.map((l, i) => (
        <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke="var(--ink)" strokeWidth={p.small ? 3 : 2} strokeLinecap="round" />
      ))}
    </svg>
  );
}

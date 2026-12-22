import { useState } from "react";
import { clamp01, DiagramFrame, lerp, type DiagramProps } from "./Frame";

const LAYERS = ["#c98f5a", "#a86f45", "#dcb07c", "#8f5a3a", "#b98357"];
const STAGES: [number, string, string][] = [
  [0, "1. Flat layers", "Rock layers lie flat, before the squeeze."],
  [
    0.15,
    "2. FOLDED = the process",
    "Plates push from both sides and the layers bend up: a FOLD mountain, high and sharp. The Himalaya is at this stage today.",
  ],
  [0.6, "3. RESIDUAL = the present state", "Crores of years of erosion cut the tops off. What is left is low and rounded: the Aravalli today (average 930 m)."],
];

/** Slider: flat layers are folded up, then worn down. "Oldest, folded, residual" in one picture. */
export default function FoldWear(_: DiagramProps) {
  const [t, setT] = useState(0);
  const lift = clamp01(t / 0.5);
  const wear = clamp01((t - 0.55) / 0.45);
  const stage = [...STAGES].reverse().find(([from]) => t >= from)!;
  const amp = lift * 85;
  const y = (x: number, k: number) => 135 + k * 17 - amp * (0.5 + 0.5 * Math.cos(((x - 300) / 100) * Math.PI)) * Math.exp(-(((x - 300) / 190) ** 2));
  const line = (k: number) => Array.from({ length: 101 }, (_v, i) => `${i * 6},${y(i * 6, k).toFixed(1)}`);
  // everything above this level has been eroded away
  const cut = lerp(20, 122, wear);

  return (
    <DiagramFrame
      title="Oldest, folded, residual"
      hint="Drag the slider"
      info={
        <span>
          <strong>{stage[1]}</strong> - {stage[2]}
        </span>
      }
    >
      <svg viewBox="0 0 600 240" role="img" aria-label="Fold mountain forming and wearing down">
        <defs>
          <clipPath id="fold-cut">
            <path d={`M0,240 L0,${cut + 14} Q150,${cut + 16} 220,${cut + 4} T300,${cut} T400,${cut + 7} T600,${cut + 14} L600,240 Z`} />
          </clipPath>
        </defs>
        {wear > 0 && <polyline points={line(0).join(" ")} fill="none" stroke="var(--ink-3)" strokeDasharray="4 5" />}
        <g clipPath="url(#fold-cut)">
          {LAYERS.map((c, k) => (
            <polygon key={c} points={`${line(k).join(" ")} 600,240 0,240`} fill={c} />
          ))}
        </g>
        {lift > 0 && wear === 0 && (
          <g fill="var(--accent)">
            <path d="M12,196 h46 v-9 l20,15 l-20,15 v-9 h-46z" />
            <path d="M588,196 h-46 v-9 l-20,15 l20,15 v-9 h46z" />
          </g>
        )}
        {wear > 0.1 && (
          <text x={300} y={24} textAnchor="middle" className="svg-label">
            dashed line = the old height, now eroded
          </text>
        )}
      </svg>
      <input type="range" min={0} max={1} step={0.01} value={t} onChange={(e) => setT(Number(e.target.value))} aria-label="Time from formation to today" />
      <div className="row faint" style={{ justifyContent: "space-between" }}>
        <span>Pre-Cambrian</span>
        <span>Today</span>
      </div>
    </DiagramFrame>
  );
}

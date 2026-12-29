import { useState } from "react";
import { DiagramFrame, type DiagramProps, usePhone } from "./Frame";

type Zone = "desert" | "aravalli" | "plain" | "hadoti";

const Z: Record<Zone, { name: string; x0: number; x1: number; height: string; rain: number; rainText: string; color: string; note: string }> = {
  desert: {
    name: "Desert",
    x0: 0,
    x1: 250,
    height: "200-300 m",
    rain: 25,
    rainText: "under 25 - 50 cm",
    color: "var(--thar)",
    note: "Low, sandy, driest. Slopes NE → SW, so the Luni runs to the Rann of Kutch.",
  },
  aravalli: {
    name: "Aravalli",
    x0: 250,
    x1: 340,
    height: "up to 1,722 m (Guru Shikhar)",
    rain: 70,
    rainText: "50-90 cm",
    color: "var(--aravalli)",
    note: "The water divide and the wall that stops the desert moving east.",
  },
  plain: {
    name: "Eastern plain",
    x0: 340,
    x1: 470,
    height: "~150-300 m",
    rain: 70,
    rainText: "60-80 cm",
    color: "var(--plain)",
    note: "River alluvium of the Banas-Chambal; Banganga and Banas flow east to the Yamuna.",
  },
  hadoti: {
    name: "Hadoti plateau",
    x0: 470,
    x1: 600,
    height: "~300-500 m",
    rain: 95,
    rainText: "80-100 cm +",
    color: "var(--hadoti)",
    note: "Lava (black soil) plateau of the south-east - the wettest division.",
  },
};

// ground line, x 0-600, y (0 = top) ; height exaggerated
const GROUND =
  "M0,170 C60,168 120,166 180,160 C215,156 240,150 255,130 L275,70 L290,95 L300,45 L315,85 L330,120 C340,140 355,150 380,154 C420,158 450,156 470,140 L480,120 C520,116 560,114 600,112 L600,220 L0,220 Z";

/** One walk across Rajasthan, west to south-east: land steps up from desert to hills, down to the plain, up to the plateau. */
export default function ReliefProfile(_: DiagramProps) {
  const [sel, setSel] = useState<Zone | null>(null);
  const phone = usePhone();
  const z = sel ? Z[sel] : null;

  return (
    <DiagramFrame
      title="Relief across Rajasthan"
      hint="Tap a zone"
      info={
        z ? (
          <span>
            <strong>{z.name}</strong> - height {z.height}; rain {z.rainText}. {z.note}
          </span>
        ) : (
          <span className="muted">Rain rises west → east: desert &lt; Aravalli &lt; plain &lt; Hadoti. Heights are exaggerated.</span>
        )
      }
    >
      <svg viewBox="0 0 600 300" role="img" aria-label="Relief profile of Rajasthan from west to east">
        <defs>
          <clipPath id="relief-ground">
            <path d={GROUND} />
          </clipPath>
        </defs>
        <g clipPath="url(#relief-ground)">
          {(Object.keys(Z) as Zone[]).map((k) => (
            <rect key={k} x={Z[k].x0} y={0} width={Z[k].x1 - Z[k].x0} height={220} fill={Z[k].color} opacity={sel && sel !== k ? 0.35 : 0.95} />
          ))}
        </g>
        <path d={GROUND} fill="none" stroke="var(--ink-3)" strokeWidth={1.5} />
        {(Object.keys(Z) as Zone[]).map((k) => (
          <g key={k} className="hot" onClick={() => setSel((x) => (x === k ? null : k))}>
            <rect x={Z[k].x0} y={20} width={Z[k].x1 - Z[k].x0} height={280} fill="transparent" />
            <text x={(Z[k].x0 + Z[k].x1) / 2} y={200} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 20 : undefined }}>
              {phone ? (k === "plain" ? "E. plain" : k === "hadoti" ? "Hadoti" : Z[k].name) : Z[k].name}
            </text>
            {/* rain bar */}
            <rect x={(Z[k].x0 + Z[k].x1) / 2 - 14} y={290 - Z[k].rain * 0.6} width={28} height={Z[k].rain * 0.6} rx={3} fill="var(--info)" opacity={0.8} />
          </g>
        ))}
        <text x={300} y={phone ? 38 : 36} textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 20 : undefined }}>
          Guru Shikhar 1,722 m
        </text>
        <text x={6} y={phone ? 17 : 14} className="svg-small" style={{ fontSize: phone ? 20 : undefined }}>
          WEST
        </text>
        <text x={594} y={phone ? 17 : 14} textAnchor="end" className="svg-small" style={{ fontSize: phone ? 20 : undefined }}>
          {phone ? "SOUTH-EAST" : "EAST / SOUTH-EAST"}
        </text>
        <text x={6} y={phone ? 246 : 240} className="svg-small" style={{ fontSize: phone ? 20 : undefined }}>
          Blue bars = rain
        </text>
        <path d="M200,150 L60,175" stroke="var(--info)" strokeWidth={2} markerEnd="url(#arr)" />
        <defs>
          <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--info)" />
          </marker>
        </defs>
        <text x={phone ? 14 : 70} y={phone ? 140 : 150} className="svg-small" style={{ fill: "var(--info)", fontSize: phone ? 20 : undefined }}>
          {phone ? "Luni → Kutch" : "Luni → Rann of Kutch"}
        </text>
      </svg>
    </DiagramFrame>
  );
}

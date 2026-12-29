import { useState } from "react";
import { DiagramFrame, type DiagramProps, usePhone } from "./Frame";

const PARTS = [
  {
    id: "thar",
    x: 0,
    w: 210,
    name: "Thar desert",
    gt: "T",
    text: "Low, sandy, dunes. Old Tethys bed lifted. Tertiary. Inland rivers, salt lakes.",
    color: "var(--thar)",
  },
  {
    id: "aravalli",
    x: 210,
    w: 110,
    name: "Aravalli",
    gt: "G",
    text: "Old worn-down fold mountains, the water divide of Rajasthan. Pre-Cambrian - the oldest. Guru Shikhar 1,722 m.",
    color: "var(--aravalli)",
  },
  {
    id: "plain",
    x: 320,
    w: 150,
    name: "Eastern plain",
    gt: "T",
    text: "Flat river plain of the Chambal-Banas-Mahi systems. Pleistocene - the newest.",
    color: "var(--plain)",
  },
  {
    id: "hadoti",
    x: 470,
    w: 130,
    name: "Hadoti plateau",
    gt: "G",
    text: "Flat-topped, stepped plateau of Vindhyan sandstone and Deccan-trap basalt (black soil). Cretaceous.",
    color: "var(--hadoti)",
  },
] as const;

const SURFACE =
  "M0,190 Q20,180 35,188 T70,186 T105,184 T140,182 T175,178 L210,170 L230,120 L245,95 L258,60 L270,90 L285,70 L300,118 L320,160 L470,165 L480,140 L600,138 L600,260 L0,260Z";

/** West → east side view of Rajasthan (T-G-T-G). */
export default function Profile(_: DiagramProps) {
  const [sel, setSel] = useState<(typeof PARTS)[number] | null>(null);
  const [showRock, setShowRock] = useState(true);
  const phone = usePhone();

  return (
    <DiagramFrame
      title="Side view, west → east"
      hint="Tap a part"
      controls={
        <button type="button" className="chip" aria-pressed={showRock} onClick={() => setShowRock((x) => !x)}>
          Show what is below
        </button>
      }
      info={
        sel ? (
          <span>
            <strong>{sel.name}</strong> <span className={`chip ${sel.gt === "G" ? "warn" : "info"}`}>{sel.gt === "G" ? "G - Gondwana" : "T - Tethys"}</span>{" "}
            {sel.text}
          </span>
        ) : (
          <span className="muted">
            Read it like a word: <strong>T - G - T - G</strong> (Thar, Aravalli, Eastern plain, Hadoti).
          </span>
        )
      }
    >
      <svg viewBox="0 0 600 290" role="img" aria-label="Cross-section of Rajasthan from west to east">
        <defs>
          <clipPath id="profile-ground">
            <path d={SURFACE} />
          </clipPath>
        </defs>
        <rect width="600" height="260" fill="var(--surface)" />
        <g clipPath="url(#profile-ground)">
          {PARTS.map((p) => (
            <rect
              key={p.id}
              x={p.x}
              y={0}
              width={p.w}
              height={260}
              fill={showRock ? (p.gt === "G" ? "var(--gondwana)" : "var(--tethys)") : p.color}
              opacity={sel && sel.id !== p.id ? 0.35 : showRock ? 0.6 : 0.9}
              className="hot"
              onClick={() => setSel(p)}
            />
          ))}
          {showRock && (
            <>
              <path d="M0,215 Q100,210 210,205" stroke="var(--surface)" strokeDasharray="3 4" fill="none" />
              <path d="M320,190 Q400,192 470,188" stroke="var(--surface)" strokeDasharray="3 4" fill="none" />
              <text x="105" y="235" textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 20 : undefined }}>
                {phone ? "sea bed + salt" : "marine sediment + salt"}
              </text>
              <text x="265" y="190" textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 20 : undefined }}>
                {phone ? "old rock" : "old folded rock"}
              </text>
              <text x="395" y="215" textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 20 : undefined }}>
                {phone ? "alluvium" : "river alluvium"}
              </text>
              <text x="535" y="200" textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 20 : undefined }}>
                {phone ? "sandstone" : "sandstone + basalt"}
              </text>
              {phone && (
                <text x="535" y="224" textAnchor="middle" className="svg-small" style={{ fontSize: 20 }}>
                  + basalt
                </text>
              )}
            </>
          )}
        </g>
        <path d={SURFACE} fill="none" stroke="var(--ink-2)" strokeWidth={1.5} pointerEvents="none" />
        {PARTS.map((p) => (
          <g key={p.id} pointerEvents="none">
            <text x={p.x + p.w / 2} y={p.id === "aravalli" ? 45 : 125} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 20 : undefined }}>
              {phone && p.id === "hadoti" ? "Hadoti" : p.name}
            </text>
            <text
              x={p.x + p.w / 2}
              y={282}
              textAnchor="middle"
              style={{ font: `800 ${phone ? 24 : 18}px var(--font)`, fill: p.gt === "G" ? "var(--gondwana)" : "var(--tethys)" }}
            >
              {p.gt}
            </text>
          </g>
        ))}
        <text x="8" y="20" className="svg-small" style={{ fontSize: phone ? 20 : undefined }}>
          ← WEST (Pakistan)
        </text>
        <text x="592" y="20" textAnchor="end" className="svg-small" style={{ fontSize: phone ? 20 : undefined }}>
          EAST (MP) →
        </text>
      </svg>
    </DiagramFrame>
  );
}

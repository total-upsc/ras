import { useState } from "react";
import { DiagramFrame, type DiagramProps, usePhone } from "./Frame";

const PARTS = {
  magma: { name: "Magma", text: "Molten rock BELOW the surface (in a magma chamber)." },
  lava: { name: "Lava", text: "The same molten rock once it comes OUT on the surface." },
  sill: {
    name: "Sill",
    text: "Magma that spreads SIDEWAYS between rock layers and hardens: a flat sheet, parallel to the layers. (S for Sideways / Sleeping)",
  },
  dyke: { name: "Dyke", text: "Magma that hardens in a VERTICAL crack, cutting ACROSS the layers - like a wall. (D for Door / standing)" },
  plateau: {
    name: "Lava plateau",
    text: "Lava pours out of long cracks (fissures) again and again and cools in flat layers of basalt. Deccan traps → Hadoti / Malwa → black soil.",
  },
} as const;
type Part = keyof typeof PARTS;

/** Cross-section of the crust with every intrusion labelled. */
export default function Volcano({ props }: DiagramProps) {
  const [sel, setSel] = useState<Part | null>((props?.focus as Part) ?? null);
  const phone = usePhone();
  const op = (p: Part) => (sel && sel !== p ? 0.35 : 1);
  const hit = (p: Part) => ({ className: "hot", onClick: () => setSel(p), style: { opacity: op(p) } });

  return (
    <DiagramFrame
      title="Magma, lava, sill, dyke, lava plateau"
      hint="Tap a label"
      info={
        sel ? (
          <span>
            <strong>{PARTS[sel].name}</strong> - {PARTS[sel].text}
          </span>
        ) : (
          <span className="muted">Below the surface = magma, sill, dyke. Above = lava, lava plateau.</span>
        )
      }
    >
      <svg viewBox="0 0 600 300" role="img" aria-label="Cross-section of a volcano with sill and dyke">
        <rect width="600" height="300" fill="var(--surface)" />
        <rect y="0" width="600" height="110" fill="var(--sea)" opacity={0.35} />
        {/* rock layers */}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="0" y={110 + i * 40} width="600" height="40" fill={i % 2 ? "#cdb68a" : "#dcc9a0"} opacity={0.75} />
        ))}
        {/* volcano cone */}
        <path d="M110,110 L190,35 L215,35 L295,110Z" fill="#8c6a4a" opacity={0.9} />
        {/* conduit */}
        <path d="M198,40 L206,40 L210,250 L194,250Z" fill="var(--magma)" />
        {/* magma chamber */}
        <g {...hit("magma")}>
          <ellipse cx="202" cy="268" rx="90" ry="26" fill="var(--magma)" />
          <text x="202" y="273" textAnchor="middle" className="svg-label" style={{ fill: "#fff", stroke: "none", fontSize: phone ? 22 : undefined }}>
            MAGMA
          </text>
        </g>
        {/* lava flow */}
        <g {...hit("lava")}>
          <path d="M200,38 Q240,60 260,95 Q275,108 300,110 L280,110 Q250,90 215,50Z" fill="var(--lava)" />
          <text x="268" y="62" className="svg-label" style={{ fontSize: phone ? 22 : undefined }}>
            LAVA
          </text>
        </g>
        {/* sill */}
        <g {...hit("sill")}>
          <rect x="210" y="186" width="160" height="9" rx="4" fill="var(--magma)" />
          <text x="378" y={phone ? 198 : 194} className="svg-label" style={{ fontSize: phone ? 22 : undefined }}>
            {phone ? "SILL (flat)" : "SILL (flat, between layers)"}
          </text>
        </g>
        {/* dyke */}
        <g {...hit("dyke")}>
          <path d="M120,255 L130,255 L118,120 L108,120Z" fill="var(--magma)" />
          <path d="M130,255 L200,255" stroke="var(--magma)" strokeWidth={8} />
          <text x={phone ? 10 : 20} y="160" className="svg-label" style={{ fontSize: phone ? 22 : undefined }}>
            DYKE
          </text>
          <text x={phone ? 10 : 20} y={phone ? 184 : 175} className="svg-small" style={{ fontSize: phone ? 21 : undefined }}>
            {phone ? "upright" : "(vertical, cuts across)"}
          </text>
        </g>
        {/* lava plateau */}
        <g {...hit("plateau")}>
          {[0, 1, 2].map((i) => (
            <rect key={i} x="430" y={72 + i * 13} width="160" height="13" fill={i % 2 ? "#3f3a36" : "#55504a"} />
          ))}
          <path d="M470,110 L474,110 L472,250 L468,250Z M530,110 L534,110 L532,250 L528,250Z" fill="var(--magma)" />
          <text x="510" y="62" textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 21 : undefined }}>
            {phone ? "LAVA PLATEAU" : "LAVA PLATEAU (basalt)"}
          </text>
          <text x={phone ? 501 : 510} y={phone ? 142 : 135} textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 21 : undefined }}>
            fissures
          </text>
        </g>
        <text x="8" y="105" className="svg-small" style={{ fontSize: phone ? 21 : undefined }}>
          surface
        </text>
      </svg>
    </DiagramFrame>
  );
}

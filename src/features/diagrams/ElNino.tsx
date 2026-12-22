import { useState } from "react";
import { DiagramFrame, Seg, usePhone, type DiagramProps } from "./Frame";

type Year = "normal" | "elnino" | "lanina";
const YEARS: Record<Year, { warm: string; warmX: number; wind: number; text: string; name: string }> = {
  normal: {
    name: "Normal year",
    warm: "M0,120 H330 Q230,170 0,185Z",
    warmX: 130,
    wind: 5,
    text: "Trade winds push warm water WEST, towards Australia and Indonesia. Normal monsoon.",
  },
  elnino: {
    name: "El Niño",
    warm: "M150,120 H545 V172 Q360,185 150,120Z",
    warmX: 400,
    wind: 2,
    text: "Trade winds WEAKEN and warm water flows back to PERU, around Christmas. Our monsoon is late and WEAK: drought risk.",
  },
  lanina: {
    name: "La Niña",
    warm: "M0,120 H240 Q160,190 0,205Z",
    warmX: 105,
    wind: 9,
    text: "Trade winds are EXTRA STRONG and the water off Peru is COLD. Our monsoon is on time and STRONG.",
  },
};

/** Pacific Ocean cut open: where the warm water sits decides our monsoon. */
export default function ElNino(_: DiagramProps) {
  const phone = usePhone();
  const [y, setY] = useState<Year>("normal");
  const s = YEARS[y];
  const font = { fontSize: phone ? 23 : 13, strokeWidth: 3 };
  return (
    <DiagramFrame
      title="El Niño and La Niña"
      info={
        <span>
          <strong>{s.name}</strong> - {s.text}
        </span>
      }
    >
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg<Year>
          label="Year"
          value={y}
          onChange={setY}
          options={[
            ["normal", "Normal"],
            ["elnino", "El Niño"],
            ["lanina", "La Niña"],
          ]}
        />
      </div>
      <svg viewBox="0 0 600 270" role="img" aria-label={`Pacific Ocean in ${s.name}`}>
        <defs>
          <marker id="en-w" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0,0L10,5L0,10Z" fill="var(--ink)" />
          </marker>
        </defs>
        <rect y={120} width={600} height={150} fill="#3f86b5" />
        <path d={s.warm} fill="#e2703a" />
        <path d="M0,270 V100 Q50,96 62,128 Q74,200 40,270Z" fill="#8a6a45" />
        <path d="M600,270 V60 L572,92 L556,78 L536,122 Q520,210 540,270Z" fill="#8a6a45" />
        <line x1={490} x2={y === "elnino" ? 330 : 120} y1={92} y2={92} stroke="var(--ink)" strokeWidth={s.wind} strokeDasharray="20 10" markerEnd="url(#en-w)">
          <animate attributeName="stroke-dashoffset" from="60" to="0" dur={y === "lanina" ? "0.7s" : y === "normal" ? "1.3s" : "3s"} repeatCount="indefinite" />
        </line>
        <text x={300} y={72} textAnchor="middle" className="svg-label" style={font}>
          trade winds{y === "elnino" ? " (weak)" : y === "lanina" ? " (very strong)" : ""}
        </text>
        <text x={s.warmX} y={147} textAnchor="middle" className="svg-label" style={font}>
          warm water
        </text>
        <text x={8} y={256} className="svg-label" style={font}>
          Australia side
        </text>
        <text x={592} y={256} textAnchor="end" className="svg-label" style={font}>
          Peru
        </text>
        {y !== "elnino" && (
          <text x={440} y={190} textAnchor="middle" className="svg-label" style={font}>
            cold water
          </text>
        )}
        <g transform="translate(14,14)">
          <rect width={phone ? 250 : 190} height={34} rx={8} fill={y === "elnino" ? "var(--bad)" : "var(--good)"} />
          <text x={10} y={23} style={{ fontSize: phone ? 24 : 14, fontWeight: 700, fill: "var(--surface)" }}>
            Monsoon: {y === "elnino" ? "WEAK" : y === "lanina" ? "STRONG" : "normal"}
          </text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

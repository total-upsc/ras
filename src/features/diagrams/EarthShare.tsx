import { useState } from "react";
import { DiagramFrame, type DiagramProps, usePhone, PickChips } from "./Frame";

const OCEANS = [
  { name: "Pacific", pct: 46.6, note: "Largest and deepest. About 1/3 of the whole Earth's surface and ~46% of the ocean area. Main remnant of Panthalassa." },
  { name: "Atlantic", pct: 23.5, note: "Second largest; opened when Pangaea split." },
  { name: "Indian", pct: 19.5, note: "Third; the only ocean named after a country." },
  { name: "Southern", pct: 6.1, note: "Around Antarctica." },
  { name: "Arctic", pct: 4.3, note: "Smallest and shallowest." },
];

/** 29 / 71 land-water split and the share of each ocean. */
export default function EarthShare(_: DiagramProps) {
  const [sel, setSel] = useState(0);
  const phone = usePhone();
  let acc = 0;
  return (
    <DiagramFrame
      title="Earth's surface"
      hint="Tap an ocean"
      info={
        <span>
          <strong>{OCEANS[sel]!.name}</strong> ≈ {OCEANS[sel]!.pct}% of ocean area. {OCEANS[sel]!.note}
        </span>
      }
    >
      <svg viewBox={`0 0 600 ${phone ? 164 : 150}`} role="img" aria-label="29 percent land, 71 percent water">
        <rect x="0" y="10" width={600 * 0.29} height="44" rx="8" fill="var(--land)" stroke="var(--gondwana)" />
        <rect x={600 * 0.29} y="10" width={600 * 0.71} height="44" rx="8" fill="var(--sea)" />
        <text x={(600 * 0.29) / 2} y="38" textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 24 : 15 }}>
          Land 29%
        </text>
        <text x={600 * 0.29 + (600 * 0.71) / 2} y="38" textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 24 : 15 }}>
          Water 71%
        </text>
        <text x="0" y="80" className="svg-small" style={{ fontSize: phone ? 21 : undefined }}>
          The 71% water, split by ocean:
        </text>
        {OCEANS.map((o, i) => {
          const x = (acc / 100) * 600;
          acc += o.pct;
          const w = (o.pct / 100) * 600;
          return (
            <g key={o.name} className="hot" onClick={() => setSel(i)}>
              <rect x={x} y="90" width={w - 2} height="40" rx="6" fill="var(--tethys)" opacity={sel === i ? 1 : 0.35 + 0.1 * (4 - i)} />
              {w > 40 && (
                <text x={x + w / 2} y="115" textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 22 : 12 }}>
                  {phone ? o.name : `${o.name} ~${Math.floor(o.pct)}%`}
                </text>
              )}
              {phone && w > 40 && (
                <text x={x + w / 2} y="154" textAnchor="middle" className="svg-label" style={{ fontSize: 22 }}>
                  ~{Math.floor(o.pct)}%
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {phone && (
        <PickChips items={OCEANS.map((o, i) => [String(i), o.name] as [string, string])} value={String(sel)} onPick={(v) => setSel(Number(v ?? sel))} />
      )}
      <p className="faint" style={{ margin: "6px 0 0" }}>
        7 continents: Asia, Africa, North America, South America, <strong>Antarctica</strong>, Europe, Australia.
      </p>
    </DiagramFrame>
  );
}

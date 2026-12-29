import { useState } from "react";
import { DiagramFrame, PickChips, type DiagramProps } from "./Frame";

// tonnes of raw material that must be carried for one tonne of the product, about
const GOODS = {
  cement: { name: "Cement", raw: "Limestone", need: 1.5, why: "The stone loses weight in the fire, so the plant stands at the QUARRY." },
  sugar: { name: "Sugar", raw: "Cane", need: 10, why: "Ten tonnes of cane give one tonne of sugar, so the mill stands near the FIELDS." },
  cloth: { name: "Cloth", raw: "Cotton", need: 1.1, why: "Cotton loses little weight. The mill can stand almost ANYWHERE." },
  drink: { name: "Cold drink", raw: "Syrup", need: 0.2, why: "Water adds weight and is found in every city, so the plant stands near the BUYERS." },
} as const;
type Good = keyof typeof GOODS;
const KM = 300;

/** Slide a factory between the raw material and the city and watch the load. */
export default function WeightLab(_: DiagramProps) {
  const [good, setGood] = useState<Good>("cement");
  const [at, setAt] = useState(5);
  const g = GOODS[good];
  const part = at / 10;
  const cost = (p: number) => KM * (g.need * p + (1 - p));
  const now = cost(part);
  const best = Math.min(cost(0), cost(1));
  const worst = Math.max(cost(0), cost(1));
  const good1 = now === best;
  const x = 95 + part * 410;
  return (
    <DiagramFrame
      title="Where should the factory stand?"
      info={
        <span>
          <strong>{good1 ? "Lowest transport cost." : "Move it to cut the cost."}</strong>{" "}
          {good1 ? g.why : `${g.need} tonnes of ${g.raw.toLowerCase()} make 1 tonne.`}
        </span>
      }
    >
      <PickChips items={(Object.keys(GOODS) as Good[]).map((k) => [k, GOODS[k].name])} value={good} onPick={(k) => k && setGood(k)} />
      <svg viewBox="0 0 600 210" role="img" aria-label="Raw material, factory and city" style={{ borderRadius: 12, marginTop: 10 }}>
        <rect width="600" height="210" fill="var(--sea)" opacity="0.4" />
        <rect y="150" width="600" height="60" fill="var(--thar)" />
        <path d="M50,162 H550" stroke="#6d6a66" strokeWidth="10" />
        <path d="M50,162 H550" stroke="#f3e6c8" strokeWidth="2" strokeDasharray="14 12" />
        <path d="M12,150 L40,104 L62,126 L80,108 L98,150 Z" fill="#a8763e" />
        {[508, 536, 564].map((bx, i) => (
          <rect key={bx} x={bx - 6} y={[96, 74, 104][i]} width="24" height={[54, 76, 46][i]} fill="#6f86a8" />
        ))}
        <g style={{ transition: "transform 0.25s" }} transform={`translate(${x},0)`}>
          <path d="M-34,150 V112 L-14,124 V112 L6,124 V112 L26,124 V150 Z" fill="var(--accent)" />
          <rect x="14" y="78" width="11" height="44" fill="var(--accent)" />
          <circle cx="24" cy="64" r="9" fill="#9aa0a8" opacity="0.7" />
        </g>
        <text x="14" y="196" className="svg-label" style={{ fontSize: 23, strokeWidth: 4 }}>
          {g.raw}
        </text>
        <text x="586" y="196" textAnchor="end" className="svg-label" style={{ fontSize: 23, strokeWidth: 4 }}>
          City
        </text>
      </svg>
      <input
        type="range"
        min={0}
        max={10}
        value={at}
        aria-label="Factory place"
        onChange={(e) => setAt(Number(e.target.value))}
        style={{ width: "100%", marginTop: 10 }}
      />
      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", alignItems: "center", gap: 10, marginTop: 6 }}>
        <strong>Transport cost</strong>
        <div style={{ height: 22, borderRadius: 6, background: "var(--surface-2)", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${(now / worst) * 100}%`, background: good1 ? "var(--good)" : "var(--bad)", transition: "width 0.3s" }} />
        </div>
      </div>
    </DiagramFrame>
  );
}

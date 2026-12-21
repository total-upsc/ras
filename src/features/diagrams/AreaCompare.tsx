import { useState } from "react";
import { DiagramFrame, Seg, type DiagramProps } from "./Frame";

type Group = "countries" | "states";

// lakh km²
const DATA: Record<Group, [string, number][]> = {
  countries: [
    ["Norway", 3.85],
    ["Japan", 3.78],
    ["Germany", 3.57],
    ["RAJASTHAN", 3.42],
    ["Finland", 3.38],
    ["Poland", 3.13],
  ],
  states: [
    ["RAJASTHAN", 3.42],
    ["Madhya Pradesh", 3.08],
    ["Maharashtra", 3.08],
    ["Uttar Pradesh", 2.41],
    ["Gujarat", 1.96],
  ],
};

/** How big is 3,42,239 km²? Against countries, against other states, as a share of India. */
export default function AreaCompare(_: DiagramProps) {
  const [set, setSet] = useState<Group>("countries");
  const rows = DATA[set];
  const max = 4;
  const share = 10.41;
  const r = 52;
  const c = 2 * Math.PI * r;

  return (
    <DiagramFrame
      title="How big is Rajasthan?"
      controls={
        <Seg<Group>
          label="Compare with"
          value={set}
          onChange={setSet}
          options={[
            ["countries", "Countries"],
            ["states", "Indian states"],
          ]}
        />
      }
      info={
        set === "countries" ? (
          <span>Rajasthan (3.42 lakh km²) sits between Germany and Finland. Book line: about 2× Britain, 5× Sri Lanka, 17× Israel.</span>
        ) : (
          <span>
            Largest state since <strong>1 Nov 2000</strong>, when Chhattisgarh was cut out of MP. Before that MP was 1st and Rajasthan 2nd.
          </span>
        )
      }
    >
      <svg viewBox="0 0 600 230" role="img" aria-label="Area comparison bars">
        {rows.map(([name, v], i) => {
          const y = 14 + i * 34;
          const raj = name === "RAJASTHAN";
          return (
            <g key={name}>
              <text x={130} y={y + 17} textAnchor="end" className="svg-label" style={{ fontWeight: raj ? 800 : 600 }}>
                {name}
              </text>
              <rect x={140} y={y} width={(v / max) * 290} height={24} rx={6} fill={raj ? "var(--accent)" : "var(--tethys)"} opacity={raj ? 1 : 0.45} />
              <text x={146 + (v / max) * 290} y={y + 17} className="svg-small">
                {v.toFixed(2)}
              </text>
            </g>
          );
        })}
        <g transform="translate(530,100)">
          <circle r={r} fill="none" stroke="var(--surface-2)" strokeWidth={18} />
          <circle r={r} fill="none" stroke="var(--accent)" strokeWidth={18} strokeDasharray={`${(share / 100) * c} ${c}`} transform="rotate(-90)" />
          <text y={4} textAnchor="middle" className="svg-label" style={{ fontSize: 15 }}>
            10.41%
          </text>
          <text y={r + 28} textAnchor="middle" className="svg-small">
            of India's area
          </text>
        </g>
        <text x={140} y={226} className="svg-small">
          lakh km² · Rajasthan = 3,42,239 km² = 1,32,139 sq mi
        </text>
      </svg>
    </DiagramFrame>
  );
}

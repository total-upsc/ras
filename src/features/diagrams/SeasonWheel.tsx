import { useState } from "react";
import { DiagramFrame, usePhone, type DiagramProps } from "./Frame";

const COLORS = { Summer: "#d9682f", Rainy: "#3f7fae", Autumn: "#c29a3a", Winter: "#7d8fb8" };
type Season = keyof typeof COLORS;
const MONTHS: [string, Season, string][] = [
  ["Jan", "Winter", "High pressure (~1019 mb), dry winds blow out. MAWATH from western disturbances, then COLD WAVES. Churu is coldest in the plains."],
  ["Feb", "Winter", "Last western disturbances. Mawath helps the wheat grain fill."],
  ["Mar", "Summer", "21 March: sun over the EQUATOR and moving north. Heat begins to build."],
  ["Apr", "Summer", "Land heats up, air pressure starts to fall."],
  ["May", "Summer", "LOO (advection), DUST STORMS (convection), SAND CYCLONES. Phalodi touched 51 °C on 19 May 2016."],
  ["Jun", "Summer", "HOTTEST month. 21 June: sun over the Tropic of Cancer. ~25 June: BURST of the monsoon from Banswara-Dungarpur."],
  ["Jul", "Rainy", "WETTEST month. Lowest pressure (~997 mb), moist winds blow in. ~8 July: all India covered."],
  ["Aug", "Rainy", "Second wettest. A BREAK of 1-3 dry weeks can come in July-August."],
  ["Sep", "Rainy", "~17 Sept: RETREAT begins from west Rajasthan. 23 Sept: sun over the equator again."],
  ["Oct", "Autumn", "KARTIK HEAT: clear sky + damp ground = hot and sticky."],
  ["Nov", "Autumn", "Dry and calm. Winds turn to blow from land to sea. Nights get cool."],
  ["Dec", "Winter", "22 Dec: sun over the Tropic of Capricorn. Western disturbances begin."],
];
const arc = (i: number, r0: number, r1: number) => {
  const p = (r: number, k: number) => {
    const a = ((k * 30 - 105) * Math.PI) / 180;
    return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`;
  };
  return `M${p(r1, i)} A${r1},${r1} 0 0 1 ${p(r1, i + 1)} L${p(r0, i + 1)} A${r0},${r0} 0 0 0 ${p(r0, i)}Z`;
};

/** The climate year as a wheel: tap a month. */
export default function SeasonWheel({ props }: DiagramProps) {
  const phone = usePhone();
  const [m, setM] = useState<number>(typeof props?.month === "number" ? props.month : 5);
  const [name, season, text] = MONTHS[m]!;
  return (
    <DiagramFrame
      title="The climate year"
      hint="Tap a month"
      info={
        <span>
          <strong>
            {name} · {season === "Rainy" ? "Rainy season" : season}
          </strong>{" "}
          - {text}
        </span>
      }
    >
      <svg viewBox="-170 -170 340 340" role="img" aria-label="Wheel of twelve months" style={{ maxHeight: 380 }}>
        {MONTHS.map(([n, s], i) => {
          const a = ((i * 30 - 90) * Math.PI) / 180;
          return (
            <g key={n} className="hot" onClick={() => setM(i)}>
              <path d={arc(i, 78, i === m ? 164 : 152)} fill={COLORS[s]} fillOpacity={i === m ? 1 : 0.6} stroke="var(--surface)" strokeWidth={2} />
              <text x={118 * Math.cos(a)} y={118 * Math.sin(a) + 5} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 17 : 14 }}>
                {n}
              </text>
            </g>
          );
        })}
        <text y={-4} textAnchor="middle" className="svg-label" style={{ fontSize: 21 }}>
          {season}
        </text>
        <text y={18} textAnchor="middle" className="svg-small" style={{ fontSize: 13 }}>
          {{ Summer: "Mar - mid June", Rainy: "late June - Sept", Autumn: "Oct - Nov", Winter: "Dec - Feb" }[season]}
        </text>
      </svg>
      <div className="row" style={{ marginTop: 8 }}>
        <button type="button" className="btn small" onClick={() => setM((m + 11) % 12)}>
          Back
        </button>
        <span className="spacer" />
        <button type="button" className="btn small primary" onClick={() => setM((m + 1) % 12)}>
          Next month
        </button>
      </div>
    </DiagramFrame>
  );
}

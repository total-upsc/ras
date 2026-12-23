import { useState } from "react";
import { DiagramFrame, Seg, usePhone, type DiagramProps } from "./Frame";

type Kind = "wind" | "rain" | "river";
const KINDS: Record<Kind, { label: string; name: string; guard: string; where: string }> = {
  wind: { label: "Wind", name: "LAYER erosion", guard: "Shelter belt", where: "Western Rajasthan. The MAIN kind in the state." },
  rain: { label: "Rain", name: "SHEET erosion", guard: "Contour bunds", where: "Thin sheets wash off slopes. Rajsamand and Sirohi in the book." },
  river: { label: "River", name: "GULLY erosion", guard: "Gully plugs", where: "Deep cuts become RAVINES: the Chambal basin." },
};
const FULL = 60;

/** Three carriers of soil. Run the years with and without protection. */
export default function SoilErosion(_: DiagramProps) {
  const phone = usePhone();
  const [kind, setKind] = useState<Kind>("wind");
  const [guard, setGuard] = useState(false);
  const [years, setYears] = useState(0);
  const [lost, setLost] = useState(0);
  const k = KINDS[kind];
  const left = FULL - lost;
  const f = { fontSize: phone ? 24 : 15, strokeWidth: phone ? 6 : 4 };
  const reset = (next: Kind) => {
    setKind(next);
    setGuard(false);
    setYears(0);
    setLost(0);
  };
  // top line of the ground: flat for wind, a slope for rain, cuts for a river
  const deep = lost * 1.9;
  const y = 150 + (kind === "river" ? 0 : lost);
  const top =
    kind === "wind"
      ? `M0,${y} H600`
      : kind === "rain"
        ? `M0,${y - 50} L600,${y}`
        : `M0,150 H90 L${125},${150 + deep} L160,150 H250 L${300},${150 + deep * 1.2} L350,150 H430 L${468},${150 + deep * 0.9} L506,150 H600`;
  const base = kind === "rain" ? "M0,160 L600,210 V300 H0Z" : "M0,210 H600 V300 H0Z";
  const plants = kind === "river" ? [40, 200, 390, 550] : [60, 150, 240, 330, 420, 510];
  const ground = (x: number) => (kind === "rain" ? y - 50 + (x / 600) * 50 : y);
  return (
    <DiagramFrame
      title="Who steals the soil?"
      controls={<Seg<Kind> label="Carrier" value={kind} onChange={reset} options={(Object.keys(KINDS) as Kind[]).map((x) => [x, KINDS[x].label])} />}
      info={
        years === 0 ? (
          <span>
            <strong>{k.name}.</strong> {k.where}
          </span>
        ) : (
          <span>
            <strong>{left > 0 ? `${k.guard}: ${guard ? "ON" : "OFF"}.` : "Top soil finished."}</strong>{" "}
            {left <= 0
              ? "Nothing grows now. This is the CREEPING DEATH of soil."
              : guard
                ? "The soil is almost safe. Watch the number."
                : "The top soil is going, a little every time."}
          </span>
        )
      }
    >
      <svg
        viewBox="0 0 600 300"
        role="img"
        aria-label={`${k.name}, ${left} parts of top soil left`}
        style={{ borderRadius: 10, background: "var(--surface-2)" }}
      >
        <path d={`${top} V300 H0Z`} fill="#6b482c" />
        {kind !== "river" && <path d={base} fill="#c79a5f" />}
        {kind === "wind" &&
          [50, 85, 120].map((h, i) => (
            <path
              key={h}
              d={`M${guard ? 90 : 10},${h} q60,-14 120,0 t120,0 t120,0`}
              fill="none"
              stroke="#d9b877"
              strokeWidth={5 - i}
              strokeDasharray="22 12"
              opacity={guard ? 0.35 : 1}
            >
              <animate attributeName="stroke-dashoffset" from="68" to="0" dur={guard ? "3s" : "1s"} repeatCount="indefinite" />
            </path>
          ))}
        {kind !== "wind" &&
          Array.from({ length: 20 }, (_x, i) => (
            <line
              key={i}
              x1={20 + i * 30}
              y1={52 + (i % 3) * 14}
              x2={13 + i * 30}
              y2={72 + (i % 3) * 14}
              stroke="#5fb8ec"
              strokeWidth={4}
              strokeLinecap="round"
            />
          ))}
        {plants.map((x) => (
          <path
            key={x}
            d={left > 0 ? `M${x},${ground(x)} v-24 m0,10 q-9,-2 -10,-13 m10,13 q9,-2 10,-13` : `M${x},${ground(x)} q3,-16 14,-14`}
            fill="none"
            stroke={left > 0 ? "#5cb85c" : "#a5673f"}
            strokeWidth={5}
            strokeLinecap="round"
          />
        ))}
        {guard &&
          kind === "wind" &&
          [18, 44].map((x) => (
            <g key={x}>
              <path d={`M${x},${y} v-50`} stroke="#8a6a45" strokeWidth={7} />
              <ellipse cx={x} cy={y - 66} rx={16} ry={34} fill="#3f8f5b" />
            </g>
          ))}
        {guard &&
          kind === "rain" &&
          [105, 285, 465].map((x) => <path key={x} d={`M${x - 16},${ground(x) + 3} q16,-34 32,0Z`} fill="#b98f58" stroke="#6b482c" strokeWidth={2} />)}
        {guard &&
          kind === "river" &&
          [
            [125, 1],
            [300, 1.2],
            [468, 0.9],
          ].map(([x = 0, m = 1]) => (
            <path
              key={x}
              d={`M${x - 24},${150 + deep * m * 0.35} h48 L${x},${150 + deep * m}Z`}
              fill="#a9adb5"
              stroke="var(--surface)"
              strokeWidth={2}
              strokeLinejoin="round"
            />
          ))}
        <text x={14} y={30} className="svg-label" style={f}>
          Top soil left: {Math.round((left / FULL) * 100)}%
        </text>
        <text x={586} y={30} textAnchor="end" className="svg-label" style={f}>
          Season {years}
        </text>
      </svg>
      <div className="row" style={{ marginTop: 8, gap: 8 }}>
        <button
          type="button"
          className="btn small primary"
          disabled={left <= 0}
          onClick={() => {
            setYears(years + 1);
            setLost(Math.min(FULL, lost + (guard ? 1 : 12)));
          }}
        >
          Run a season
        </button>
        <button type="button" className="btn small" aria-pressed={guard} disabled={left <= 0} onClick={() => setGuard(!guard)}>
          {guard ? `Remove ${k.guard.toLowerCase()}` : `Add ${k.guard.toLowerCase()}`}
        </button>
        <button type="button" className="btn small" onClick={() => reset(kind)}>
          Reset
        </button>
      </div>
    </DiagramFrame>
  );
}

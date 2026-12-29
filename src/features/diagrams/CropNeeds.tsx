import { useState } from "react";
import { DiagramFrame, usePhone, type DiagramProps } from "./Frame";

// rain in cm, heat in C
const CROPS = [
  { names: ["Bajra"], rain: [25, 50], heat: [25, 35], soil: "sandy soil", color: "#d9a63a" },
  { names: ["Wheat, barley,", "mustard"], rain: [50, 100], heat: [15, 20], soil: "alluvial soil", color: "#e0c14a" },
  { names: ["Cotton, maize"], rain: [50, 100], heat: [21, 28], soil: "black soil for cotton, red loamy for maize", color: "#e89a6a" },
  { names: ["Sugarcane"], rain: [125, 150], heat: [21, 28], soil: "alluvial soil", color: "#6fae5a" },
  { names: ["Rice"], rain: [150, 200], heat: [21, 28], soil: "alluvial soil", color: "#6fb7e0" },
] as const;
const X = (cm: number) => 56 + (cm / 210) * 530;
const Y = (c: number) => 262 - ((c - 10) / 28) * 246;

/** Rain across, heat up: move the field and see which crop is happy there. */
export default function CropNeeds(_: DiagramProps) {
  const phone = usePhone();
  const [rain, setRain] = useState(110);
  const [heat, setHeat] = useState(32);
  const [grown, setGrown] = useState<number[]>([]);
  const fits = (r: number, h: number) => CROPS.flatMap((c, i) => (r >= c.rain[0] && r <= c.rain[1] && h >= c.heat[0] && h <= c.heat[1] ? [i] : []));
  const here = fits(rain, heat);
  const move = (r: number, h: number) => {
    setRain(r);
    setHeat(h);
    setGrown([...new Set([...grown, ...fits(r, h)])]);
  };
  const size = phone ? 23 : 16;
  return (
    <DiagramFrame
      title="Which crop is happy here?"
      controls={
        <span className="chip">
          Found {grown.length} of {CROPS.length}
        </span>
      }
      info={
        here.length ? (
          <span>
            {here.map((i) => (
              <span key={i}>
                <strong>{CROPS[i]!.names.join(" ")}</strong>: {CROPS[i]!.soil}.{" "}
              </span>
            ))}
          </span>
        ) : (
          <span className="muted">No crop of the list likes this. Move the rain or the heat.</span>
        )
      }
    >
      <svg viewBox="0 0 600 310" role="img" aria-label="Rain and heat that each crop needs" style={{ borderRadius: 12, background: "var(--surface-2)" }}>
        {[50, 100, 150, 200].map((r) => (
          <g key={r}>
            <path d={`M${X(r)},16 V262`} stroke="var(--line)" />
            <text x={X(r)} y={290} textAnchor="middle" className="svg-label" style={{ fontSize: size }}>
              {r}
            </text>
          </g>
        ))}
        {[15, 20, 25, 30, 35].map((h) => (
          <g key={h}>
            <path d={`M56,${Y(h)} H586`} stroke="var(--line)" />
            <text x={46} y={Y(h) + 6} textAnchor="end" className="svg-label" style={{ fontSize: size }}>
              {h}
            </text>
          </g>
        ))}
        {CROPS.map((c, i) => (
          <g key={c.names[0]}>
            <rect
              x={X(c.rain[0])}
              y={Y(c.heat[1])}
              width={X(c.rain[1]) - X(c.rain[0])}
              height={Y(c.heat[0]) - Y(c.heat[1])}
              rx="6"
              fill={c.color}
              fillOpacity={here.includes(i) ? 0.95 : 0.4}
              stroke={here.includes(i) ? "var(--ink)" : "none"}
              strokeWidth="2"
            />
            {c.names.map((n, k) => (
              <text
                key={n}
                x={n === "Sugarcane" ? X(137) : X(c.rain[0]) + 4}
                y={n === "Sugarcane" ? Y(28) - 8 : Y(c.heat[1]) + size * (k + 0.9)}
                textAnchor={n === "Sugarcane" ? "middle" : "start"}
                className="svg-label"
                style={{ fontSize: size, strokeWidth: 4 }}
              >
                {n}
              </text>
            ))}
          </g>
        ))}
        <circle cx={X(rain)} cy={Y(heat)} r={phone ? 13 : 9} fill="var(--accent)" fillOpacity="0.35" stroke="var(--accent)" strokeWidth="4" />
      </svg>
      {(
        [
          ["Rain", rain, 10, 205, "cm", (v: number) => move(v, heat)],
          ["Heat", heat, 12, 37, "C", (v: number) => move(rain, v)],
        ] as const
      ).map(([name, v, min, max, unit, set]) => (
        <label key={name} style={{ display: "grid", gridTemplateColumns: "44px 1fr 64px", alignItems: "center", gap: 8, marginTop: 10 }}>
          <strong>{name}</strong>
          <input type="range" min={min} max={max} value={v} aria-label={name} onChange={(e) => set(Number(e.target.value))} style={{ width: "100%" }} />
          <span style={{ textAlign: "right" }}>
            {v} {unit}
          </span>
        </label>
      ))}
    </DiagramFrame>
  );
}

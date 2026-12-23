import { useState } from "react";
import { DiagramFrame, usePhone, type DiagramProps } from "./Frame";

const PARTS: [string, string, number, string][] = [
  ["Organic", "#4f7a3a", 5, "Only 5%, but it gives fertility."],
  ["Minerals", "#b5844c", 45, "The biggest part: sand, silt and clay."],
  ["Water", "#3f97d6", 25, "Water fills half of the gaps."],
  ["Air", "#a9bccb", 25, "Air fills the other half of the gaps. Roots breathe it."],
];
const START = [25, 25, 25, 25];

/** Guess the recipe of soil: four parts that must make 100. */
export default function SoilMix(_: DiagramProps) {
  const phone = usePhone();
  const [mix, setMix] = useState(START);
  const [done, setDone] = useState(false);
  const total = mix.reduce((a, b) => a + b, 0);
  const off = PARTS.findIndex(([, , want], i) => mix[i] !== want);
  const change = (i: number, by: number) => {
    setDone(false);
    setMix(mix.map((v, k) => (k === i ? Math.max(0, Math.min(100, v + by)) : v)));
  };
  let y = 270;
  return (
    <DiagramFrame
      title="Make soil in a jar"
      info={
        done && off < 0 ? (
          <span>
            <strong>Perfect soil.</strong> Minerals 45, water 25, air 25, organic 5.
          </span>
        ) : done ? (
          <span>
            <strong>
              {PARTS[off]![0]}: too {mix[off]! > PARTS[off]![2] ? "much" : "little"}.
            </strong>{" "}
            {PARTS[off]![3]}
          </span>
        ) : (
          <span className="muted">{total === 100 ? "Total is 100. Is this the right recipe? Check." : `Total now: ${total}. Make it 100, then check.`}</span>
        )
      }
    >
      <svg viewBox="0 0 600 290" role="img" aria-label="Jar with four parts of soil" style={{ borderRadius: 10, background: "var(--surface-2)" }}>
        <clipPath id="soil-jar">
          <rect x={190} y={20} width={220} height={250} rx={18} />
        </clipPath>
        <g clipPath="url(#soil-jar)">
          <rect x={190} y={20} width={220} height={250} fill="var(--surface)" />
          {[...PARTS.keys()].reverse().map((i) => {
            const h = (mix[i]! / Math.max(100, total)) * 250;
            y -= h;
            return <rect key={i} x={190} y={y} width={220} height={h} fill={PARTS[i]![1]} style={{ transition: "all .3s" }} />;
          })}
        </g>
        <rect x={190} y={20} width={220} height={250} rx={18} fill="none" stroke="var(--ink-3)" strokeWidth={4} />
        <text x={430} y={150} className="svg-label" style={{ fontSize: phone ? 28 : 20, strokeWidth: 4 }}>
          {total} / 100
        </text>
      </svg>
      <div className="grid grid-2" style={{ gridTemplateColumns: phone ? "1fr" : "1fr 1fr", gap: 8, marginTop: 8 }}>
        {PARTS.map(([name, color], i) => (
          <div key={name} className="row" style={{ gap: 8, flexWrap: "nowrap" }}>
            <span aria-hidden style={{ width: 14, height: 14, borderRadius: 4, background: color }} />
            <strong>{name}</strong>
            <span className="spacer" />
            <button type="button" className="btn small" aria-label={`Less ${name}`} onClick={() => change(i, -5)}>
              -
            </button>
            <span style={{ width: 34, textAlign: "center" }}>{mix[i]}</span>
            <button type="button" className="btn small" aria-label={`More ${name}`} onClick={() => change(i, 5)}>
              +
            </button>
          </div>
        ))}
      </div>
      <div className="row" style={{ marginTop: 8, gap: 8 }}>
        <button type="button" className="btn small primary" disabled={total !== 100} onClick={() => setDone(true)}>
          Check
        </button>
        <button
          type="button"
          className="btn small"
          onClick={() => {
            setMix(PARTS.map((p) => p[2]));
            setDone(true);
          }}
        >
          Show answer
        </button>
        <button
          type="button"
          className="btn small"
          onClick={() => {
            setMix(START);
            setDone(false);
          }}
        >
          Reset
        </button>
      </div>
    </DiagramFrame>
  );
}

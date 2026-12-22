import { useState } from "react";
import { DiagramFrame, usePhone, type DiagramProps } from "./Frame";

const DAMS = [
  { name: "Gandhi Sagar", short: "Gandhi", mw: 115, stage: "I", place: "Mandsaur, MADHYA PRADESH", note: "Largest on the Chambal, but not in Rajasthan." },
  {
    name: "Rana Pratap Sagar",
    short: "Rana P.",
    mw: 172,
    stage: "II",
    place: "Rawatbhata, Chittorgarh",
    note: "LARGEST dam of Rajasthan by water stored. Makes the most power.",
  },
  { name: "Jawahar Sagar", short: "Jawahar", mw: 99, stage: "III", place: "Kota-Bundi", note: "Third in line." },
  { name: "Kota barrage", short: "Kota", mw: 0, stage: "I", place: "Kota city", note: "NO power: it turns the water into irrigation canals." },
];
const X = [96, 236, 376, 516];
const TOP = [58, 98, 138, 178];

/** The four Chambal dams as a staircase of water, with the power added up. */
export default function ChambalDams(_: DiagramProps) {
  const phone = usePhone();
  const [i, setI] = useState(0);
  const dam = DAMS[i]!;
  const sum = DAMS.slice(0, i + 1).reduce((a, x) => a + x.mw, 0);
  const f = (big: number, small: number) => ({ fontSize: phone ? big : small, strokeWidth: phone ? 6 : 4 });
  return (
    <DiagramFrame
      title="Four dams on the Chambal"
      hint="South to north"
      info={
        <span>
          <strong>
            {i + 1}. {dam.name}
          </strong>{" "}
          (Stage {dam.stage}, {dam.place}) - {dam.note}
        </span>
      }
    >
      <svg viewBox="0 0 600 290" role="img" aria-label="Side view of the four Chambal dams" style={{ borderRadius: 10 }}>
        <rect width={600} height={290} fill="var(--surface-2)" />
        <path
          d={`M0,290 V${TOP[0]! + 44} H${X[0]! + 10} V${TOP[1]! + 44} H${X[1]! + 10} V${TOP[2]! + 44} H${X[2]! + 10} V${TOP[3]! + 44} H${X[3]! + 10} V250 H600 V290Z`}
          fill="var(--hadoti)"
          opacity={0.75}
        />
        {DAMS.map((x, k) => {
          const from = k ? X[k - 1]! + 10 : 0;
          return (
            <g key={x.name} className="hot" onClick={() => setI(k)}>
              <rect x={from} y={TOP[k]! + 6} width={X[k]! - from} height={38} fill="#3f97d6" opacity={k <= i ? 0.95 : 0.4} />
              {k <= i && (
                <path d={`M${X[k]! + 13},${TOP[k]! + 8} V${k < 3 ? TOP[k + 1]! + 10 : 244}`} stroke="#8fd0f7" strokeWidth={8} strokeDasharray="9 7">
                  <animate attributeName="stroke-dashoffset" from="32" to="0" dur="0.7s" repeatCount="indefinite" />
                </path>
              )}
              <rect
                x={X[k]! - 8}
                y={TOP[k]! - 6}
                width={18}
                height={k < 3 ? 90 : 78}
                rx={3}
                fill={k === i ? "var(--accent)" : "var(--ink-3)"}
                stroke="var(--surface)"
                strokeWidth={2}
              />
              <text x={X[k]!} y={TOP[k]! - 14} textAnchor="middle" className="svg-label" style={f(21, 13)}>
                {phone ? x.short : x.name}
              </text>
              <text x={X[k]! - 40} y={TOP[k]! + 32} textAnchor="middle" className="svg-label" style={f(19, 13)}>
                {x.mw ? (phone ? x.mw : `${x.mw} MW`) : "canal"}
              </text>
            </g>
          );
        })}
        <line x1={X[0]! + 24} x2={X[0]! + 24} y1={8} y2={284} stroke="var(--ink)" strokeDasharray="4 6" opacity={0.6} />
        <text x={X[0]! + 16} y={276} textAnchor="end" className="svg-label" style={f(21, 13)}>
          MP
        </text>
        <text x={X[0]! + 34} y={276} className="svg-label" style={f(21, 13)}>
          RAJASTHAN
        </text>
      </svg>
      <div className="stack" style={{ gap: 6, marginTop: 10 }}>
        <div style={{ display: "flex", height: 26, borderRadius: 8, overflow: "hidden", background: "var(--surface-2)" }} aria-hidden>
          {DAMS.slice(0, 3).map((x, k) => (
            <div
              key={x.name}
              style={{
                width: `${(x.mw / 386) * 100}%`,
                background: ["#5b6fd6", "#3f97d6", "#3f9d6b"][k],
                opacity: k <= i ? 0.9 : 0.12,
                transition: "opacity .4s",
              }}
            />
          ))}
        </div>
        <div>
          Power so far: <strong>{sum} MW</strong>
          {i >= 2 && (
            <>
              . Shared 50 : 50 with MP, so Rajasthan gets <strong>193 MW</strong>.
            </>
          )}
        </div>
      </div>
      <div className="row" style={{ marginTop: 8 }}>
        <button type="button" className="btn small" disabled={i === 0} onClick={() => setI(i - 1)}>
          Back
        </button>
        <span className="spacer" />
        <button type="button" className="btn small primary" onClick={() => setI((i + 1) % 4)}>
          {i === 3 ? "Start again" : "Next dam"}
        </button>
      </div>
    </DiagramFrame>
  );
}

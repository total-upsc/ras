import { useState } from "react";
import { DiagramFrame, Seg, usePhone, type DiagramProps } from "./Frame";

const TIMES = ["Morning", "Noon", "Evening", "Night"] as const;
const FULL = [55, 100, 45, 15];
const SAY = [
  ["The sun is up. Panels run the home.", "Spare solar power starts to PUMP water up."],
  ["Too much solar power! The spare part is wasted.", "Spare solar power pumps water UP. The top lake is full."],
  ["The sun has gone and everyone needs power. Coal must work.", "Water comes DOWN, turns the turbine and lights the home."],
  ["No sun. Coal must work all night.", "The last water still gives power. Tomorrow the sun fills the lake again."],
];

/** A water battery through one day: solar pumps water up, falling water gives power after sunset. */
export default function PowerDay(_: DiagramProps) {
  const phone = usePhone();
  const [t, setT] = useState(0);
  const [store, setStore] = useState(true);
  const day = t < 2;
  const full = store ? FULL[t]! : 15;
  const lit = day || store;
  const f = { fontSize: phone ? 23 : 15 };
  const top = 56 * (full / 100);
  const low = 56 * (1 - full / 100);
  const flow = !store ? "" : day ? "up" : "down";
  return (
    <DiagramFrame
      title="A water battery"
      controls={
        <div className="row">
          <Seg label="Time" value={String(t)} onChange={(v) => setT(Number(v))} options={TIMES.map((x, i) => [String(i), x])} />
          <button type="button" className="btn small" aria-pressed={store} onClick={() => setStore(!store)}>
            {store ? "Take the lakes away" : "Add the two lakes"}
          </button>
        </div>
      }
      info={
        <span>
          <strong>{TIMES[t]}.</strong> {SAY[t]![store ? 1 : 0]}
        </span>
      }
    >
      <svg viewBox="0 0 600 330" role="img" aria-label={`Power at ${TIMES[t]}`}>
        <rect x={0} y={0} width={600} height={330} rx={12} fill={day ? "#8fc3ea" : "#1d2742"} opacity={day ? 0.35 : 0.9} />
        {day ? (
          <circle cx={t === 0 ? 70 : 150} cy={t === 0 ? 90 : 55} r={t === 0 ? 26 : 34} fill="#f2b63c" />
        ) : (
          <circle cx={150} cy={55} r={20} fill="#e8e6d8" />
        )}
        <path d="M250 330 L300 120 L430 120 L470 250 L600 250 L600 330 Z" fill="#7b6a52" />
        <path d="M40 270 L130 270 L155 215 L65 215 Z" fill="#23406b" stroke="#9db8dd" strokeWidth={2} />
        <path d="M85 270 L110 215 M52 243 L142 243" stroke="#9db8dd" strokeWidth={2} />
        <text x={96} y={302} textAnchor="middle" className="svg-label" style={{ ...f, fill: day ? undefined : "#fff" }}>
          Solar
        </text>
        <rect x={195} y={225} width={56} height={48} fill={lit ? "#f6dc8a" : "#5a5f6b"} stroke="#3a3f49" strokeWidth={2} />
        <path d="M186 226 L223 194 L260 226 Z" fill="#a4553c" />
        <text x={214} y={302} textAnchor="middle" className="svg-label" style={{ ...f, fill: day ? undefined : "#fff" }}>
          Home
        </text>
        {store && (
          <g>
            <rect x={310} y={64} width={110} height={56} fill="none" stroke="#dfe9f5" strokeWidth={3} />
            <rect x={311} y={120 - top} width={108} height={top} fill="#3f97d6" />
            <rect x={480} y={194} width={110} height={56} fill="none" stroke="#dfe9f5" strokeWidth={3} />
            <rect x={481} y={250 - low} width={108} height={low} fill="#3f97d6" />
            <path d="M420 112 L480 200" stroke={day ? "#f2b63c" : "#6fc3ff"} strokeWidth={9} strokeDasharray="14 8" />
            <text x={365} y={50} textAnchor="middle" className="svg-label" style={{ ...f, fill: day ? undefined : "#fff" }}>
              Top lake
            </text>
            <text x={530} y={282} textAnchor="middle" className="svg-label" style={{ ...f, fill: "#fff" }}>
              Low lake
            </text>
            <text x={474} y={145} className="svg-label" style={{ ...f, fill: day ? undefined : "#fff" }}>
              {flow}
            </text>
          </g>
        )}
        {!store && !day && (
          <g>
            <path d="M330 120 L340 60 L370 60 L380 120 Z" fill="#8a8f98" />
            <path d="M352 52 q12 -18 30 -10 q16 -20 34 -4" stroke="#b9bdc6" strokeWidth={9} fill="none" />
            <text x={392} y={108} className="svg-label" style={{ ...f, fill: "#fff" }}>
              Coal
            </text>
          </g>
        )}
      </svg>
    </DiagramFrame>
  );
}

import { useState } from "react";
import { DiagramFrame, Seg, type DiagramProps, usePhone } from "./Frame";

const PEAKS: [string, number, string][] = [
  ["Guru Shikhar", 1722, "Sirohi"],
  ["Ser", 1597, "Sirohi"],
  ["Dilwara", 1442, "Sirohi"],
  ["Jarga", 1431, "Udaipur"],
  ["Achalgarh", 1380, "Sirohi"],
  ["Kumbhalgarh", 1224, "Rajsamand"],
  ["Raghunathgarh", 1055, "Sikar"],
  ["Todgarh", 934, "Beawar"],
  ["Taragarh", 873, "Ajmer"],
  ["Nag hills", 795, "Ajmer"],
];

const deal = () => {
  const set = [...PEAKS].sort(() => Math.random() - 0.5).slice(0, 5);
  return { cards: set, order: [...set].sort((a, b) => b[1] - a[1]).map((p) => p[0]) };
};

/** Peak heights as bars, and a "tap from highest to lowest" game. */
export default function PeakChart(_: DiagramProps) {
  const [mode, setMode] = useState<"chart" | "game">("chart");
  const [game, setGame] = useState(deal);
  const [done, setDone] = useState<string[]>([]);
  const [slips, setSlips] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const phone = usePhone();
  const bx = phone ? 160 : 126;
  const bw = phone ? 220 : 330;
  const over = done.length === game.order.length;

  const tap = (name: string) => {
    if (done.includes(name)) return;
    if (name === game.order[done.length]) {
      setDone([...done, name]);
      setWrong(null);
    } else {
      setSlips((n) => n + 1);
      setWrong(name);
    }
  };
  const again = () => {
    setGame(deal());
    setDone([]);
    setSlips(0);
    setWrong(null);
  };

  return (
    <DiagramFrame
      title="Highest peaks"
      controls={
        <Seg<"chart" | "game">
          label="Mode"
          value={mode}
          onChange={setMode}
          options={[
            ["chart", "Heights"],
            ["game", "Put in order"],
          ]}
        />
      }
      info={
        mode === "chart" ? (
          <span className="muted">South is high, north is low. Four of the top five are in Sirohi; Jarga is in Udaipur.</span>
        ) : over ? (
          <div className="row">
            <strong>{slips === 0 ? "All five, no slips." : `Done with ${slips} slip${slips > 1 ? "s" : ""}.`}</strong>
            <button type="button" className="btn small primary" onClick={again}>
              New set
            </button>
          </div>
        ) : (
          <span>
            <strong>Tap the {done.length === 0 ? "HIGHEST" : "next highest"} peak.</strong>{" "}
            {wrong && <span className="chip bad">{wrong} is lower than another one here</span>}
          </span>
        )
      }
    >
      {mode === "chart" ? (
        <svg viewBox="0 0 600 300" role="img" aria-label="Heights of the highest peaks in metres">
          {PEAKS.map(([name, h, where], i) => (
            <g key={name} transform={`translate(0,${6 + i * 29})`}>
              <text x={bx - 8} y={phone ? 19 : 15} textAnchor="end" className="svg-label" style={{ fontSize: phone ? 20 : undefined }}>
                {name}
              </text>
              <rect x={bx} y={2} width={(h / 1722) * bw} height={phone ? 22 : 19} rx={5} fill={where === "Sirohi" ? "var(--accent)" : "var(--aravalli)"} />
              <text x={bx + 6 + (h / 1722) * bw} y={phone ? 19 : 16} className="svg-small" style={{ fontSize: phone ? 20 : undefined }}>
                {h.toLocaleString("en-IN")} m · {where}
              </text>
            </g>
          ))}
        </svg>
      ) : (
        <div className="grid grid-2">
          {game.cards.map(([name, h, where]) => {
            const at = done.indexOf(name);
            return (
              <button key={name} type="button" className={`check-opt${at >= 0 ? " right" : wrong === name ? " wrong" : ""}`} onClick={() => tap(name)}>
                {at >= 0 ? `${at + 1}. ${name} - ${h.toLocaleString("en-IN")} m, ${where}` : name}
              </button>
            );
          })}
        </div>
      )}
    </DiagramFrame>
  );
}

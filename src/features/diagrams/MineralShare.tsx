import { useState } from "react";
import { DiagramFrame, type DiagramProps } from "./Frame";

// Rajasthan's share of India's resources in the ground, Indian Bureau of Mines, 1 April 2020
const SHARES: [string, number, string][] = [
  ["Potash", 94, "Almost all of it, but no mining yet."],
  ["Lead-zinc", 89, "Rampura-Agucha, Rajpura-Dariba, Zawar."],
  ["Wollastonite", 88, "Belka Pahar, Sirohi."],
  ["Gypsum", 82, "Bikaner and Nagaur."],
  ["Marble", 63, "Rajsamand and Makrana."],
  ["Copper ore", 54, "Largest store, but MP gives more output."],
  ["Rock phosphate", 31, "Jhamar Kotra. Other states have more."],
  ["Tungsten", 27, "Degana and Balda, both closed."],
];

/** Guess the share first, then see it. */
export default function MineralShare(_: DiagramProps) {
  const [at, setAt] = useState(0);
  const [guess, setGuess] = useState(50);
  const [open, setOpen] = useState(false);
  const [offs, setOffs] = useState<number[]>([]);
  const cur = SHARES[at];
  const shown = cur ? at + Number(open) : SHARES.length;
  const restart = () => {
    setAt(0);
    setGuess(50);
    setOpen(false);
    setOffs([]);
  };
  const off = cur ? Math.abs(guess - cur[1]) : 0;
  return (
    <DiagramFrame
      title="Guess Rajasthan's share"
      controls={
        cur && (
          <button type="button" className="btn small" onClick={() => setAt(SHARES.length)}>
            Show all
          </button>
        )
      }
      info={
        !cur ? (
          <div className="row">
            <strong>
              {offs.length ? `On average you were ${Math.round(offs.reduce((a, b) => a + b, 0) / offs.length)} away.` : "Share of India's resources, 2020."}
            </strong>
            <button type="button" className="btn small primary" onClick={restart}>
              Play again
            </button>
          </div>
        ) : open ? (
          <div className="row">
            <span className={`chip ${off <= 10 ? "good" : "bad"}`}>{off <= 10 ? "Close" : `${off} away`}</span>
            <span>
              <strong>
                {cur[0]} {cur[1]}%.
              </strong>{" "}
              {cur[2]}
            </span>
            <button
              type="button"
              className="btn small primary"
              onClick={() => {
                setAt(at + 1);
                setGuess(50);
                setOpen(false);
              }}
            >
              {at === SHARES.length - 1 ? "Finish" : "Next"}
            </button>
          </div>
        ) : (
          <span className="muted">
            {at + 1} of {SHARES.length}. Move the slider, then check.
          </span>
        )
      }
    >
      {cur && (
        <div className="stack" style={{ gap: 8, marginBottom: 14 }}>
          <div className="row">
            <strong style={{ fontSize: 20 }}>{cur[0]}</strong>
            <span className="spacer" />
            <strong style={{ fontSize: 20 }}>{guess}%</strong>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={guess}
            disabled={open}
            onChange={(e) => setGuess(Number(e.target.value))}
            aria-label={`Your guess for ${cur[0]}`}
            style={{ width: "100%" }}
          />
          <div>
            <button
              type="button"
              className="btn small primary"
              disabled={open}
              onClick={() => {
                setOpen(true);
                setOffs([...offs, off]);
              }}
            >
              Check
            </button>
          </div>
        </div>
      )}
      <div className="stack" style={{ gap: 6 }}>
        {SHARES.slice(0, shown).map(([name, v]) => (
          <div key={name} style={{ display: "grid", gridTemplateColumns: "118px 1fr 44px", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 14 }}>{name}</span>
            <span style={{ height: 14, borderRadius: 7, background: "var(--surface-2)", overflow: "hidden" }}>
              <span style={{ display: "block", height: "100%", width: `${v}%`, borderRadius: 7, background: "var(--accent)" }} />
            </span>
            <strong style={{ fontSize: 14 }}>{v}%</strong>
          </div>
        ))}
      </div>
    </DiagramFrame>
  );
}

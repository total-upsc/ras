import { useState } from "react";
import { DiagramFrame } from "./Frame";

/** name, Rajasthan's share of India in percent, one line to remember */
export type Share = [string, number, string];

/** Guess the share first, then see it. */
export default function ShareGuess({ title, shares, about }: { title: string; shares: Share[]; about: string }) {
  const [at, setAt] = useState(0);
  const [guess, setGuess] = useState(50);
  const [open, setOpen] = useState(false);
  const [offs, setOffs] = useState<number[]>([]);
  const cur = shares[at];
  const shown = cur ? at + Number(open) : shares.length;
  const restart = () => {
    setAt(0);
    setGuess(50);
    setOpen(false);
    setOffs([]);
  };
  const off = cur ? Math.abs(guess - cur[1]) : 0;
  return (
    <DiagramFrame
      title={title}
      controls={
        cur && (
          <button type="button" className="btn small" onClick={() => setAt(shares.length)}>
            Show all
          </button>
        )
      }
      info={
        !cur ? (
          <div className="row">
            <strong>{offs.length ? `On average you were ${Math.round(offs.reduce((a, b) => a + b, 0) / offs.length)} away.` : about}</strong>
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
              {at === shares.length - 1 ? "Finish" : "Next"}
            </button>
          </div>
        ) : (
          <span className="muted">
            {at + 1} of {shares.length}. Move the slider, then check.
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
        {shares.slice(0, shown).map(([name, v]) => (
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

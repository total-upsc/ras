import { useState } from "react";
import { DiagramFrame, type DiagramProps } from "./Frame";
import { shuffle } from "./SortGame";

const LAKES = [
  { name: "Anasagar", year: 1137, by: "Arnoraj Chauhan" },
  { name: "Pichola", year: 1388, by: "a Banjara, Rana Lakha's time" },
  { name: "Udaisagar", year: 1564, by: "Udai Singh" },
  { name: "Mansagar", year: 1610, by: "Man Singh I" },
  { name: "Rajsamand", year: 1676, by: "Raj Singh" },
  { name: "Fateh Sagar", year: 1688, by: "Jai Singh" },
  { name: "Jaisamand", year: 1691, by: "Jai Singh" },
  { name: "Kaylana", year: 1872, by: "Sir Pratap Singh" },
  { name: "Foy Sagar", year: 1892, by: "Engineer Foy" },
];
type Lake = (typeof LAKES)[number];
const at = (y: number) => ((y - 1100) / 830) * 100;
const deal = (n: number) => shuffle(shuffle(LAKES).slice(0, n));

/** Put the lakes in order of age; each right tap drops it on the time line. */
export default function LakeTimeline(_: DiagramProps) {
  const [cards, setCards] = useState<Lake[]>(() => deal(5));
  const [done, setDone] = useState<Lake[]>([]);
  const [wrong, setWrong] = useState<Lake | null>(null);
  const [miss, setMiss] = useState(0);
  const order = [...cards].sort((a, b) => a.year - b.year);
  const left = cards.filter((c) => !done.includes(c));
  const start = (n: number) => {
    setCards(deal(n));
    setDone([]);
    setWrong(null);
    setMiss(0);
  };
  return (
    <DiagramFrame
      title="Oldest lake first"
      info={
        left.length === 0 ? (
          <div className="row">
            <span className={`chip ${miss ? "" : "good"}`}>{miss ? `${miss} wrong ${miss === 1 ? "tap" : "taps"}` : "Perfect"}</span>
            <button type="button" className="btn small primary" onClick={() => start(5)}>
              5 more
            </button>
            <button type="button" className="btn small" onClick={() => start(9)}>
              All 9
            </button>
          </div>
        ) : wrong ? (
          <span>
            <strong>Not {wrong.name} yet.</strong> One of the others is older.
          </span>
        ) : (
          <span className="muted">{done.length ? "Which one came next?" : "Tap the oldest lake."} Years show when the lake was finished.</span>
        )
      }
    >
      <div style={{ position: "relative", height: 34, margin: "4px 10px 10px" }} aria-hidden>
        <div style={{ position: "absolute", left: 0, right: 0, top: 10, height: 4, borderRadius: 2, background: "var(--line)" }} />
        {done.map((l) => (
          <div
            key={l.name}
            style={{
              position: "absolute",
              left: `${at(l.year)}%`,
              top: 4,
              width: 14,
              height: 14,
              marginLeft: -7,
              borderRadius: 7,
              background: "var(--accent)",
              border: "2px solid var(--surface)",
            }}
          />
        ))}
        {[1200, 1400, 1600, 1800].map((y) => (
          <span key={y} className="faint" style={{ position: "absolute", left: `${at(y)}%`, top: 18, transform: "translateX(-50%)", fontSize: 12 }}>
            {y}
          </span>
        ))}
      </div>
      <div className="stack" style={{ gap: 6 }}>
        {order.map((_l, i) => {
          const l = done[i];
          return (
            <div key={i} style={{ minHeight: 34, padding: "6px 12px", borderRadius: 8, background: "var(--surface-2)", opacity: l ? 1 : 0.55 }}>
              {l ? (
                <>
                  <strong>{l.year}</strong> {l.name} <span className="muted">- {l.by}</span>
                </>
              ) : (
                <span className="faint">{i + 1}</span>
              )}
            </div>
          );
        })}
      </div>
      {left.length > 0 && (
        <div className="row" style={{ gap: 8, marginTop: 12 }}>
          {left.map((l) => (
            <button
              key={l.name}
              type="button"
              className="btn small"
              style={wrong === l ? { borderColor: "var(--bad)", color: "var(--bad)" } : undefined}
              onClick={() => {
                if (l === order[done.length]) {
                  setDone([...done, l]);
                  setWrong(null);
                } else {
                  setWrong(l);
                  setMiss(miss + 1);
                }
              }}
            >
              {l.name}
            </button>
          ))}
        </div>
      )}
    </DiagramFrame>
  );
}

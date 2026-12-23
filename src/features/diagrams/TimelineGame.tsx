import { useState } from "react";
import { DiagramFrame } from "./Frame";
import { shuffle } from "./SortGame";

export interface Dated {
  name: string;
  /** used for the order; may have a part of a year, such as 2019.6 */
  year: number;
  by: string;
  /** shown in place of the year */
  when?: string;
}
const deal = (all: Dated[], n: number) => shuffle(shuffle(all).slice(0, n));

interface Props {
  title: string;
  items: Dated[];
  /** first year, last year and the years written under the line */
  span: [number, number];
  ticks: number[];
  /** what one card is, such as "lake" */
  thing: string;
  hint?: string;
}

/** Put the cards in order of age; each right tap drops one on the time line. */
export default function TimelineGame({ title, items, span, ticks, thing, hint }: Props) {
  const at = (y: number) => ((y - span[0]) / (span[1] - span[0])) * 100;
  const [cards, setCards] = useState<Dated[]>(() => deal(items, 5));
  const [done, setDone] = useState<Dated[]>([]);
  const [wrong, setWrong] = useState<Dated | null>(null);
  const [miss, setMiss] = useState(0);
  const order = [...cards].sort((a, b) => a.year - b.year);
  const left = cards.filter((c) => !done.includes(c));
  const start = (n: number) => {
    setCards(deal(items, n));
    setDone([]);
    setWrong(null);
    setMiss(0);
  };
  return (
    <DiagramFrame
      title={title}
      info={
        left.length === 0 ? (
          <div className="row">
            <span className={`chip ${miss ? "" : "good"}`}>{miss ? `${miss} wrong ${miss === 1 ? "tap" : "taps"}` : "Perfect"}</span>
            <button type="button" className="btn small primary" onClick={() => start(5)}>
              5 more
            </button>
            <button type="button" className="btn small" onClick={() => start(items.length)}>
              All {items.length}
            </button>
          </div>
        ) : wrong ? (
          <span>
            <strong>Not {wrong.name} yet.</strong> One of the others is older.
          </span>
        ) : (
          <span className="muted">
            {done.length ? "Which one came next?" : `Tap the oldest ${thing}.`} {hint}
          </span>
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
        {ticks.map((y) => (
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
                  <strong>{l.when ?? l.year}</strong> {l.name} <span className="muted">- {l.by}</span>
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

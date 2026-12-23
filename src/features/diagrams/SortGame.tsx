import { useState } from "react";
import { DiagramFrame, Seg } from "./Frame";

export interface SortCard {
  name: string;
  to: string;
  note: string;
}
export interface SortSet {
  label: string;
  bins: string[];
  cards: SortCard[];
}
export const card = (name: string, to: string, note: string): SortCard => ({ name, to, note });
export const shuffle = <T,>(a: T[]) =>
  a
    .map((x) => [Math.random(), x] as const)
    .sort((p, q) => p[0] - q[0])
    .map(([, x]) => x);

/** One name at a time: send it to the right place. Wrong ones come back. */
export default function SortGame({ title, sets, first }: { title: string; sets: Record<string, SortSet>; first: string }) {
  const [set, setSet] = useState(first);
  const [deck, setDeck] = useState(() => shuffle(sets[first]!.cards));
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const card = deck[0];
  const start = (s: string) => {
    setSet(s);
    setDeck(shuffle(sets[s]!.cards));
    setGot(null);
    setScore([0, 0]);
  };
  const right = card && got === card.to;
  return (
    <DiagramFrame
      title={title}
      controls={<Seg label="Set" value={set} onChange={start} options={Object.entries(sets).map(([k, v]) => [k, v.label])} />}
      info={
        !card ? (
          <div className="row">
            <strong>
              All sorted. {score[0]} right in {score[1]} tries.
            </strong>
            <button type="button" className="btn small primary" onClick={() => start(set)}>
              Play again
            </button>
          </div>
        ) : got ? (
          <div className="row">
            <span className={`chip ${right ? "good" : "bad"}`}>{right ? "Right" : `No, ${card.to}`}</span>
            <span>{card.note}</span>
            <button
              type="button"
              className="btn small primary"
              onClick={() => {
                setDeck(right ? deck.slice(1) : [...deck.slice(1), card]);
                setGot(null);
              }}
            >
              Next
            </button>
          </div>
        ) : (
          <span className="muted">{deck.length} left. A wrong one comes back later.</span>
        )
      }
    >
      {card && (
        <div className="stack" style={{ gap: 14 }}>
          <div style={{ textAlign: "center", fontSize: 28, fontWeight: 800, padding: "18px 8px", borderRadius: 12, background: "var(--surface-2)" }}>
            {card.name}
          </div>
          <div className="grid grid-2" style={{ gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {sets[set]!.bins.map((b) => (
              <button
                key={b}
                type="button"
                className={`check-opt${got && b === card.to ? " right" : got === b ? " wrong" : ""}`}
                onClick={() => {
                  if (got) return;
                  setGot(b);
                  setScore(([r, t]) => [r + Number(b === card.to), t + 1]);
                }}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      )}
    </DiagramFrame>
  );
}

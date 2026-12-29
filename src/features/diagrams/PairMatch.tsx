import { useState } from "react";
import { DiagramFrame, Seg } from "./Frame";
import { shuffle } from "./SortGame";

export interface PairSet {
  label: string;
  pairs: [string, string][];
}
const deal = (all: [string, string][]) => {
  const got: [string, string][] = [];
  for (const p of shuffle(all)) if (got.length < 5 && got.every((g) => g[1] !== p[1])) got.push(p);
  return { left: got, right: shuffle(got.map((g) => g[1])) };
};

/** Five names and five meanings: tap a name, then its partner. */
export default function PairMatch({ title, sets, first }: { title: string; sets: Record<string, PairSet>; first: string }) {
  const [set, setSet] = useState(first);
  const [round, setRound] = useState(() => deal(sets[first]!.pairs));
  const [pick, setPick] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [miss, setMiss] = useState(0);
  const start = (s: string) => {
    setSet(s);
    setRound(deal(sets[s]!.pairs));
    setPick(null);
    setDone([]);
    setWrong(null);
    setMiss(0);
  };
  const partner = (name: string) => round.left.find((p) => p[0] === name)![1];
  const over = done.length === round.left.length;
  const cell = (on: boolean, ok: boolean, bad: boolean) => ({
    className: `check-opt${ok ? " right" : bad ? " wrong" : ""}`,
    style: { width: "100%", outline: on ? "2px solid var(--accent)" : undefined },
  });
  return (
    <DiagramFrame
      title={title}
      controls={<Seg label="Set" value={set} onChange={start} options={Object.entries(sets).map(([k, v]) => [k, v.label])} />}
      info={
        over ? (
          <div className="row">
            <span className={`chip ${miss ? "" : "good"}`}>{miss ? `Done, ${miss} wrong` : "Perfect"}</span>
            <button type="button" className="btn small primary" onClick={() => start(set)}>
              Next five
            </button>
          </div>
        ) : wrong ? (
          <span>
            <span className="chip bad">No</span> {pick} is not {wrong}. Try another.
          </span>
        ) : (
          <span className="muted">{pick ? `Now tap the partner of ${pick}.` : "Tap a name on the left."}</span>
        )
      }
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {round.left.map(([name], i) => {
          const r = round.right[i]!;
          const rDone = done.some((n) => partner(n) === r);
          return (
            <div key={name} style={{ display: "contents" }}>
              <button
                type="button"
                data-side="left"
                {...cell(pick === name, done.includes(name), false)}
                onClick={() => {
                  if (done.includes(name)) return;
                  setPick(name);
                  setWrong(null);
                }}
              >
                {name}
              </button>
              <button
                type="button"
                data-side="right"
                {...cell(false, rDone, wrong === r)}
                onClick={() => {
                  if (!pick || rDone) return;
                  if (partner(pick) === r) {
                    setDone([...done, pick]);
                    setPick(null);
                    setWrong(null);
                  } else {
                    setWrong(r);
                    setMiss(miss + 1);
                  }
                }}
              >
                {r}
              </button>
            </div>
          );
        })}
      </div>
    </DiagramFrame>
  );
}

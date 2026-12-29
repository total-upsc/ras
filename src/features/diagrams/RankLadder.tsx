import { useState } from "react";
import { MEASURES, MEASURE_IDS, show, type Measure } from "@/content/geo/measures";
import { PEOPLE, type People } from "@/content/geo/people";
import { DiagramFrame, PickChips, type DiagramProps } from "./Frame";
import { shuffle } from "./SortGame";

type Pick = Measure | "mix";
interface Round {
  m: Measure;
  cards: People[];
}
// four districts with clearly different values
const deal = (pick: Pick): Round => {
  const m = pick === "mix" ? shuffle(MEASURE_IDS)[0]! : pick;
  const all = PEOPLE.map((p) => p[m]);
  const gap = (Math.max(...all) - Math.min(...all)) * 0.01;
  const cards: People[] = [];
  for (const p of shuffle([...PEOPLE])) if (cards.length < 4 && cards.every((c) => Math.abs(c[m] - p[m]) > gap)) cards.push(p);
  return { m, cards };
};

/** Four districts: tap them from highest to lowest, the way RAS asks. */
export default function RankLadder({ props }: DiagramProps) {
  const [pick, setPick] = useState<Pick>((props?.measure as Pick) ?? "mix");
  const [round, setRound] = useState(() => deal(pick));
  const [done, setDone] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [clean, setClean] = useState(true);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const { m, cards } = round;
  const order = [...cards].sort((a, b) => b[m] - a[m]);
  const next = order[done.length];
  const start = (p: Pick) => {
    setPick(p);
    setRound(deal(p));
    setDone([]);
    setWrong(null);
    setClean(true);
  };
  const tap = (p: People) => {
    if (!next || done.includes(p.name)) return;
    if (p.name !== next.name) {
      setWrong(p.name);
      setClean(false);
      return;
    }
    setWrong(null);
    setDone([...done, p.name]);
    if (done.length === order.length - 1) setScore(([r, t]) => [r + Number(clean), t + 1]);
  };
  const top = order[0]![m];
  return (
    <DiagramFrame
      title="Highest to lowest"
      controls={
        <span className="chip">
          {score[0]}/{score[1]}
        </span>
      }
      info={
        next ? (
          wrong ? (
            <span>
              <span className="chip bad">No</span> {wrong} is lower than another one that is left.
            </span>
          ) : (
            <span>Tap the highest one that is left. Four in all.</span>
          )
        ) : (
          <div className="row">
            <span className={`chip ${clean ? "good" : "bad"}`}>{clean ? "All right" : "Try once more"}</span>
            <button type="button" className="btn small primary" onClick={() => start(pick)}>
              Next four
            </button>
          </div>
        )
      }
    >
      <PickChips
        items={[["mix", "Mix"] as [Pick, string], ...MEASURE_IDS.map((k): [Pick, string] => [k, MEASURES[k].label])]}
        value={pick}
        onPick={(k) => {
          if (!k) return;
          setScore([0, 0]);
          start(k);
        }}
      />
      <div style={{ margin: "12px 0 8px" }}>
        <strong>Start with the {MEASURES[m].ask}</strong>
      </div>
      <div className="stack" style={{ gap: 8 }}>
        {order.map((p, i) => {
          const open = i < done.length;
          return (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "24px 1fr", alignItems: "center", gap: 8 }}>
              <strong>{i + 1}</strong>
              <div style={{ position: "relative", minHeight: 34, borderRadius: 8, background: "var(--surface-2)", overflow: "hidden" }}>
                {open && (
                  <div style={{ position: "absolute", inset: 0, width: `${Math.max(3, (p[m] / top) * 100)}%`, background: "var(--accent)", opacity: 0.35 }} />
                )}
                <div style={{ position: "relative", display: "flex", justifyContent: "space-between", gap: 8, padding: "6px 10px" }}>
                  <span>{open ? p.name : "?"}</span>
                  <strong>{open ? show(p, m) : ""}</strong>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
        {cards.map((p) => (
          <button
            key={p.name}
            type="button"
            className={`check-opt${done.includes(p.name) ? " right" : wrong === p.name ? " wrong" : ""}`}
            onClick={() => tap(p)}
          >
            {p.name}
          </button>
        ))}
      </div>
    </DiagramFrame>
  );
}

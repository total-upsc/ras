import { useEffect, useMemo, useState } from "react";
import { bySize, figure, NAME, PATTERNS, sumLine, type FigureId, type PatternKey } from "@/content/figures";
import { DiagramFrame, Seg, type DiagramProps } from "./Frame";
import { FigureSvg } from "./FigureSvg";

type Level = "1" | "2" | "3";
const ROUND = 8;
/** Prelims pace: 150 questions in 3 hours. */
const PACE = 72;

const EASY: FigureId[] = [
  "fan-3-1:tri",
  "fan-4-1:tri",
  "fan-3-2:tri",
  "mid-6:tri",
  "mid-8:tri",
  "nest-3:tri",
  "nest-4:tri",
  "rows-3:tri",
  "rows-4:tri",
  "gridx-3:tri",
  "boxes-2:tri",
  "boxes-3:tri",
  "two-1-1:tri",
  "two-2-1:tri",
  "net-2:tri",
  "s53:sq",
  "r42:rect",
];
const HARD: FigureId[] = [
  "star36:tri",
  "x22:tri",
  "ell:tri",
  "trap:tri",
  "kite:tri",
  "peak18:tri",
  "q16:tri",
  "q36:tri",
  "q28:tri",
  "q34:tri",
  "q26:tri",
  "q51:tri",
  "q33:tri",
  "s12:sq",
  "s20:sq",
  "s11:sq",
  "s7:sq",
  "r21:rect",
  "r18:rect",
  "r24:rect",
  "r25:rect",
];

const mix = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j]!, b[i]!];
  }
  return b;
};

interface Item {
  fig: FigureId;
  options: string[];
  answer: string;
  why: string;
}

function nameItem(key: PatternKey): Item {
  const p = PATTERNS[key];
  const a = p.a.min + 1 + Math.floor(Math.random() * (p.a.max - p.a.min));
  const others = mix(
    Object.values(PATTERNS)
      .map((x) => x.title)
      .filter((t) => t !== p.title),
  ).slice(0, 3);
  return { fig: p.id(a, 1) as FigureId, answer: p.title, options: mix([p.title, ...others]), why: p.rule };
}

function countItem(fig: FigureId): Item {
  const f = figure(fig);
  const n = f.shapes.length;
  const sizes = bySize(f);
  const stop = n - sizes.at(-1)![1];
  const near = [stop, n + 2, n - 1, n + 1, n - 2, n + 3].filter((x, i, l) => x > 1 && x !== n && l.indexOf(x) === i).slice(0, 3);
  const text = [n, ...near].sort((x, y) => x - y).map(String);
  return { fig, answer: String(n), options: text, why: `By size: ${sumLine(f)}` };
}

const makeRound = (level: Level): Item[] =>
  level === "1"
    ? mix(Object.keys(PATTERNS) as PatternKey[]).map(nameItem)
    : mix(level === "2" ? EASY : HARD)
        .slice(0, ROUND)
        .map(countItem);

/** Three levels: name the pattern, count easy figures, count exam figures against the clock. */
export default function CountGame(_: DiagramProps) {
  const [level, setLevel] = useState<Level>("1");
  const [run, setRun] = useState(0);
  const items = useMemo(() => makeRound(level), [level, run]); // eslint-disable-line react-hooks/exhaustive-deps
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const [on, setOn] = useState(false);
  const [sec, setSec] = useState(0);
  const [spent, setSpent] = useState(0);
  const q = items[at];
  const live = on && !!q && pick === null;

  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [live]);

  const begin = (l: Level, start: boolean) => {
    setLevel(l);
    setRun((r) => r + 1);
    setAt(0);
    setPick(null);
    setRight(0);
    setSec(0);
    setSpent(0);
    setOn(start);
  };
  const seg = (
    <Seg
      label="Level"
      value={level}
      options={[
        ["1", "Level 1"],
        ["2", "Level 2"],
        ["3", "Level 3"],
      ]}
      onChange={(l) => begin(l, false)}
    />
  );
  const goal = { "1": "Name the pattern. No counting.", "2": "Count easy figures.", "3": "Count exam-level figures." }[level];

  if (!on)
    return (
      <DiagramFrame title="Figure game" controls={seg} info={`${ROUND} figures. Exam pace is ${PACE} seconds for one question.`}>
        <div className="row">
          <strong>{goal}</strong>
          <span className="spacer" />
          <button type="button" className="btn primary" onClick={() => begin(level, true)}>
            Start
          </button>
        </div>
      </DiagramFrame>
    );

  if (!q) {
    const pass = right >= ROUND - 2;
    return (
      <DiagramFrame
        title="Figure game"
        controls={seg}
        info={pass ? (level === "3" ? "You are ready for the Prelims mock." : "Good. Go to the next level.") : "Play this level once more."}
      >
        <div className="row">
          <strong>
            {right} / {items.length} right · {Math.round(spent / items.length)} s for one figure
          </strong>
          <span className="spacer" />
          <button type="button" className="btn small" onClick={() => begin(level, true)}>
            Play again
          </button>
          {pass && level !== "3" && (
            <button type="button" className="btn small primary" onClick={() => begin(level === "1" ? "2" : "3", true)}>
              Next level
            </button>
          )}
        </div>
      </DiagramFrame>
    );
  }

  const f = figure(q.fig);
  return (
    <DiagramFrame
      title={level === "1" ? "Which pattern is this?" : `How many ${NAME[f.kind][1]}?`}
      controls={seg}
      info={
        pick === null ? (
          <span className="muted">
            Figure {at + 1} of {items.length} · {sec} s{sec > PACE ? " (over exam pace)" : ""}
          </span>
        ) : (
          <span>
            <strong>{pick === q.answer ? "Right." : `Answer: ${q.answer}.`}</strong> {q.why}
          </span>
        )
      }
    >
      <FigureSvg f={f} label="Figure" />
      <div className="grid grid-2" style={{ gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 10 }}>
        {q.options.map((o) => (
          <button
            key={o}
            type="button"
            className={`check-opt${pick === null ? "" : o === q.answer ? " right" : o === pick ? " wrong" : ""}`}
            disabled={pick !== null}
            onClick={() => {
              setPick(o);
              setSpent((s) => s + sec);
              if (o === q.answer) setRight((r) => r + 1);
            }}
          >
            {o}
          </button>
        ))}
      </div>
      {pick !== null && (
        <div className="row" style={{ marginTop: 8 }}>
          <span className="spacer" />
          <button type="button" className="btn small primary" onClick={() => (setAt(at + 1), setPick(null), setSec(0))}>
            {at + 1 === items.length ? "See score" : "Next"}
          </button>
        </div>
      )}
    </DiagramFrame>
  );
}

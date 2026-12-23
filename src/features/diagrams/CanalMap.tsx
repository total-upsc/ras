import { useState, type MouseEvent } from "react";
import { BRANCHES, CANALS, IGNP, LIFTS, NORTH_RIVERS, type Canal } from "@/content/geo/canals";
import type { Pt } from "@/content/geo/rivers";
import { DiagramFrame, PhoneLabel, PickChips, Seg, usePhone, type DiagramProps } from "./Frame";
import { Land, nearest, P, riverPoints, StopMark, toLine, upTo } from "./riverDraw";

type View = "all" | "lifts" | "branches";
const TOWNS: [string, Pt, "start" | "end"][] = [
  ["Harike", [74.95, 31.15], "start"],
  ["Masitawali", [74.45, 29.95], "start"],
  ["Mohangarh", [71.3, 27.3], "start"],
  ["Gadra Road", [70.62, 25.72], "start"],
];
const VIEWS: Record<View, { label: string; canals: Canal[]; zoom: [number, number, number, number] }> = {
  all: { label: "All canals", canals: CANALS, zoom: [69.2, 32.2, 79.0, 21.6] },
  lifts: { label: "7 lifts", canals: LIFTS, zoom: [69.4, 31.4, 76.6, 25.4] },
  branches: { label: "9 branches", canals: BRANCHES, zoom: [69.4, 31.4, 76.6, 25.4] },
};
const pick = (a: Canal[], not?: string) => {
  const pool = a.filter((x) => x.name !== not);
  return pool[Math.floor(Math.random() * pool.length)]!;
};

/** Canals of Rajasthan and the lifts and branches of the IGNP: tap a line, then find it from a clue. */
export default function CanalMap({ props }: DiagramProps) {
  const phone = usePhone();
  const [view, setView] = useState<View>((props?.view as View) ?? "all");
  const [sel, setSel] = useState<string | null>(null);
  const [quiz, setQuiz] = useState(false);
  const [ask, setAsk] = useState(() => pick(VIEWS[view].canals));
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const { canals, zoom } = VIEWS[view];
  const [X0, Y0] = P([zoom[0], zoom[1]]);
  const [X1, Y1] = P([zoom[2], zoom[3]]);
  const u = (X1 - X0) / 640;
  const lines = (c: Canal) => [c.pts, ...(c.arms ?? [])].map((l) => l.map(P));
  const reset = (v: View, q: boolean) => {
    setView(v);
    setQuiz(q);
    setSel(null);
    setGot(null);
    setAsk(pick(VIEWS[v].canals));
    setScore([0, 0]);
  };
  const tap = (e: MouseEvent<SVGSVGElement>) => {
    const m = e.currentTarget.getScreenCTM();
    if (!m) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const far = (c: Canal) => Math.min(...lines(c).map((l) => nearest(l, [p.x, p.y]).d));
    const name = [...canals].sort((a, b) => far(a) - far(b)).find((c) => far(c) < (phone ? 40 : 22) * u)?.name;
    if (!name) return;
    if (!quiz) return setSel(sel === name ? null : name);
    if (got) return;
    setGot(name);
    setScore(([r, t]) => [r + Number(name === ask.name), t + 1]);
  };
  const chosen = canals.find((c) => c.name === sel);
  const lit = (c: Canal) => (quiz ? got !== null && (c === ask || c.name === got) : c === chosen);
  const main = IGNP.map(P);
  const text = (key: string, at: Pt, side: "start" | "middle" | "end", size: number, fill?: string) => (
    <text key={key} x={at[0]} y={at[1]} textAnchor={side} className="svg-label" pointerEvents="none" style={{ fontSize: size * u, strokeWidth: 4 * u, fill }}>
      {key}
    </text>
  );
  return (
    <DiagramFrame
      title={view === "all" ? "Canals of Rajasthan" : "Indira Gandhi canal"}
      hint={phone ? undefined : "Courses are approximate"}
      controls={
        <button type="button" className="btn small" onClick={() => reset(view, !quiz)}>
          {quiz ? "Explore" : "Start quiz"}
        </button>
      }
      info={
        quiz ? (
          <div className="row">
            <strong>Tap: {ask.clue}</strong>
            {got && (
              <>
                <span className={`chip ${got === ask.name ? "good" : "bad"}`}>{got === ask.name ? "Right" : `No, it is ${ask.name}`}</span>
                <button
                  type="button"
                  className="btn small primary"
                  onClick={() => {
                    setAsk(pick(canals, ask.name));
                    setGot(null);
                  }}
                >
                  Next
                </button>
              </>
            )}
            <span className="spacer" />
            <span className="chip">
              {score[0]}/{score[1]}
            </span>
          </div>
        ) : chosen ? (
          <span>
            <strong>{chosen.name}</strong> - {chosen.clue}. {chosen.note}
          </span>
        ) : (
          <span className="muted">Tap a line to learn it, then start the quiz.</span>
        )
      }
    >
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg<View> label="View" value={view} onChange={(v) => reset(v, quiz)} options={(Object.keys(VIEWS) as View[]).map((v) => [v, VIEWS[v].label])} />
      </div>
      <svg
        viewBox={`${X0} ${Y0} ${X1 - X0} ${Y1 - Y0}`}
        role="img"
        aria-label={`Map: ${VIEWS[view].label}`}
        style={{ maxHeight: 600, borderRadius: 10, background: "var(--sea)", cursor: "pointer" }}
        onClick={tap}
      >
        <Land u={u} />
        <g pointerEvents="none" fill="none" strokeLinejoin="round" strokeLinecap="round">
          {[...NORTH_RIVERS.map((r) => r.map(P)), riverPoints("Chambal"), riverPoints("Mahi")].map((r, i) => (
            <polyline key={i} points={toLine(r)} stroke="#3f97d6" strokeWidth={2.2 * u} opacity={0.45} />
          ))}
          {view !== "all" && <polyline points={toLine(main)} stroke="#1fa39a" strokeWidth={7 * u} />}
          {canals.map((c) => {
            const on = lit(c);
            const bad = quiz && got === c.name && c !== ask;
            return lines(c).map((l, i) => (
              <g key={c.name + i}>
                {on && <polyline points={toLine(l)} stroke={bad ? "var(--bad)" : "var(--accent)"} strokeWidth={15 * u} opacity={0.6} />}
                <polyline
                  points={toLine(l)}
                  stroke={c.color}
                  strokeWidth={(phone ? 7 : 5) * u}
                  strokeDasharray={c.planned ? `${10 * u} ${9 * u}` : undefined}
                />
              </g>
            ));
          })}
        </g>
        <g pointerEvents="none">
          {view !== "all" &&
            TOWNS.map(([n, at]) => {
              const [x, y] = P(at);
              return <StopMark key={n} kind="town" x={x} y={y} r={8 * u} />;
            })}
          {view !== "all" && !phone && TOWNS.map(([n, at, side]) => text(n, [P(at)[0] + 11 * u, P(at)[1] + 4 * u], side, 12, "var(--ink-2)"))}
          {!phone && canals.filter((c) => !quiz || lit(c)).map((c) => text(c.name, P(c.tag), c.side, 13))}
          {phone &&
            canals
              .filter((c) => (quiz ? got !== null && c === ask : c === chosen))
              .map((c) => {
                const [x, y] = upTo(lines(c)[0]!, 0.6).slice(-1)[0]!;
                return <PhoneLabel key={c.name} x={x} y={y - 6 * u} text={c.name} left={X0} right={X1} />;
              })}
        </g>
      </svg>
      {phone && !quiz && <PickChips items={canals.map((c) => [c.name, c.name])} value={sel} onPick={setSel} colors={canals.map((c) => c.color)} />}
    </DiagramFrame>
  );
}

import { useState, type MouseEvent } from "react";
import { ARAVALLI_LINE } from "@/content/geo/rajasthan";
import { INTO, RIVER_LINES, SYSTEMS, type Pt, type StopKind } from "@/content/geo/rivers";
import { DiagramFrame, PhoneLabel, PickChips, Seg, usePhone } from "./Frame";
import { Land, P, riverPoints, StopMark, toLine } from "./riverDraw";

export interface Dot {
  name: string;
  at: [number, number];
  /** what the quiz asks, never with the name in it */
  clue: string;
  note: string;
  /** name on the left side of the mark */
  left?: boolean;
  color?: string;
}
export interface PlaceSet {
  label: string;
  short?: string;
  dots: Dot[];
  mark: StopKind;
  /** [west, north, east, south] when only a part of the state is needed */
  zoom?: [number, number, number, number];
  aravalli?: boolean;
  key?: [string, string][];
}
export const dot = (name: string, lon: number, lat: number, clue: string, note: string, left = false): Dot => ({ name, at: [lon, lat], clue, note, left });
const pick = (dots: Dot[], not?: string) => {
  const pool = dots.filter((x) => x.name !== not);
  return pool[Math.floor(Math.random() * pool.length)]!;
};

/** Places on the Rajasthan map: tap to learn, then find each one from a clue. */
export default function PlaceMap({ title, sets, first }: { title: string; sets: Record<string, PlaceSet>; first: string }) {
  const phone = usePhone();
  const [view, setView] = useState(first);
  const [sel, setSel] = useState<string | null>(null);
  const [quiz, setQuiz] = useState(false);
  const [ask, setAsk] = useState(() => pick(sets[first]!.dots));
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const set = sets[view]!;
  const { dots } = set;
  const [w0, n0, e0, s0] = set.zoom ?? [69.2, 30.4, 78.9, 22.9];
  const [X0, Y0] = P([w0, n0]);
  const [X1, Y1] = P([e0, s0]);
  const u = (X1 - X0) / 640; // keeps marks and names the same size when zoomed
  const spot = Object.fromEntries(dots.map((x) => [x.name, P(x.at)])) as Record<string, Pt>;
  const reset = (v: string, q: boolean) => {
    setView(v);
    setQuiz(q);
    setSel(null);
    setGot(null);
    setAsk(pick(sets[v]!.dots));
    setScore([0, 0]);
  };
  // the nearest mark takes the tap, so close neighbours never hide each other
  const tap = (e: MouseEvent<SVGSVGElement>) => {
    const m = e.currentTarget.getScreenCTM();
    if (!m) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const far = (x: Dot) => Math.hypot(spot[x.name]![0] - p.x, spot[x.name]![1] - p.y);
    const name = [...dots].sort((a, b) => far(a) - far(b)).find((x) => far(x) < (phone ? 46 : 26) * u)?.name;
    if (!name) return;
    if (!quiz) return setSel(sel === name ? null : name);
    if (got) return;
    setGot(name);
    setScore(([r, t]) => [r + Number(name === ask.name), t + 1]);
  };
  const chosen = dots.find((x) => x.name === sel);
  const lit = (x: Dot) => (quiz ? got !== null && (x.name === ask.name || x.name === got) : sel === x.name);

  // names go where they fit: the chosen side first, then the others; a name with no room shows when tapped
  const taken: [number, number, number, number, string?][] = Object.entries(spot).map(([n, [x, y]]) => [x - 17 * u, y - 7 * u, x + 17 * u, y + 7 * u, n]);
  const names = [...dots]
    .filter((x) => !phone && (!quiz || lit(x)))
    .sort((a, b) => Number(lit(b)) - Number(lit(a)))
    .flatMap((x) => {
      const [px, py] = spot[x.name]!;
      const len = x.name.length * 7.2 * u;
      const right: [number, number] = [px + 12 * u, py + 4.5 * u];
      const left: [number, number] = [px - 12 * u - len, py + 4.5 * u];
      const tries: [number, number][] = [...(x.left ? [left, right] : [right, left]), [px - len / 2, py + 21 * u], [px - len / 2, py - 11 * u]];
      const at = tries.find(([tx, ty]) => {
        const b: (typeof taken)[number] = [tx, ty - 10 * u, tx + len, ty + 3 * u];
        if (b[0] < X0 || b[2] > X1) return false;
        if (taken.some((o) => o[4] !== x.name && b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])) return false;
        taken.push(b);
        return true;
      });
      return at || lit(x) ? [{ name: x.name, at: at ?? right }] : [];
    });

  return (
    <DiagramFrame
      title={title}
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
                    setAsk(pick(dots, ask.name));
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
          <span className="muted">Tap a mark to learn it, then start the quiz.</span>
        )
      }
    >
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg label="View" value={view} onChange={(v) => reset(v, quiz)} options={Object.entries(sets).map(([k, v]) => [k, (phone && v.short) || v.label])} />
      </div>
      <svg
        viewBox={`${X0} ${Y0} ${X1 - X0} ${Y1 - Y0}`}
        role="img"
        aria-label={`Map: ${set.label}`}
        style={{ maxHeight: 540, borderRadius: 10, background: "var(--sea)" }}
        onClick={tap}
      >
        <Land u={u} />
        <g pointerEvents="none">
          {set.aravalli && (
            <polyline points={toLine(ARAVALLI_LINE.map(P))} fill="none" stroke="var(--aravalli)" strokeWidth={9} strokeDasharray="1 13" strokeLinecap="round" />
          )}
          {!set.aravalli &&
            Object.entries(RIVER_LINES)
              .filter(([n]) => n !== "Yamuna")
              .map(([n, r]) => (
                <polyline
                  key={n}
                  points={toLine(riverPoints(n))}
                  fill="none"
                  stroke={SYSTEMS[r.system].color}
                  strokeWidth={(INTO[n] && n !== "Banas" ? 1.6 : 3.2) * u}
                  opacity={set.mark === "lake" ? 0.3 : 0.6}
                />
              ))}
        </g>
        {dots.map((x) => {
          const [px, py] = spot[x.name]!;
          const bad = quiz && got === x.name && got !== ask.name;
          const r = (phone ? 13 : 9) * u;
          return (
            <g key={x.name} className="hot">
              <circle cx={px} cy={py} r={16 * u} fill="transparent" />
              {lit(x) && <circle cx={px} cy={py} r={(phone ? 24 : 18) * u} fill={bad ? "var(--bad)" : "var(--accent)"} opacity={0.55} />}
              {x.color ? (
                <ellipse cx={px} cy={py} rx={r * 1.15} ry={r * 0.8} fill={x.color} stroke="var(--surface)" strokeWidth={r * 0.25} />
              ) : (
                <StopMark kind={set.mark} x={px} y={py} r={r} />
              )}
            </g>
          );
        })}
        {names.map((n) => (
          <text key={n.name} x={n.at[0]} y={n.at[1]} className="svg-label" pointerEvents="none" style={{ fontSize: 13 * u, strokeWidth: 4 * u }}>
            {n.name}
          </text>
        ))}
        {phone &&
          dots
            .filter((x) => (quiz ? got !== null && x.name === ask.name : x.name === sel))
            .map((x) => <PhoneLabel key={x.name} x={spot[x.name]![0]} y={spot[x.name]![1] - 10 * u} text={x.name} left={X0} right={X1} />)}
      </svg>
      {set.key && (
        <div className="row" style={{ gap: 14, marginTop: 8 }}>
          {set.key.map(([text, color]) => (
            <span key={text} className="muted">
              <span aria-hidden style={{ width: 12, height: 9, borderRadius: 6, background: color, display: "inline-block", marginRight: 6 }} />
              {text}
            </span>
          ))}
        </div>
      )}
      {phone && !quiz && <PickChips items={dots.map((x) => [x.name, x.name])} value={sel} onPick={setSel} />}
    </DiagramFrame>
  );
}

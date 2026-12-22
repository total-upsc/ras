import { useState } from "react";
import { ARAVALLI_LINE } from "@/content/geo/rajasthan";
import { INTO, RIVER_LINES, SYSTEMS, type RiverSystem } from "@/content/geo/rivers";
import { DiagramFrame, PhoneLabel, PickChips, Seg, usePhone, type DiagramProps } from "./Frame";
import { Land, P, riverPoints, toLine, upTo } from "./riverDraw";

type View = "all" | RiverSystem;
const MAIN: [string, string][] = [
  ["Luni", "Naag hills (Ajmer) → Rann of Kutch. 495 km. Salty after Balotra."],
  ["West Banas", "Naya Sanwara (Sirohi) → Little Rann of Kutch. 266 km."],
  ["Sabarmati", "Padrara hills (Udaipur) → Gulf of Khambhat. 416 km."],
  ["Mahi", "Vindhyas (Dhar, MP) → Gulf of Khambhat. 576 km. Cuts the Tropic of Cancer twice."],
  ["Ghaggar", "Shivalik (Himachal) → sand near Hanumangarh. The old Saraswati."],
  ["Kantli", "Khandela hills (Sikar) → sand at the Churu border. ~100 km."],
  ["Sabi", "Sewar hills (Jaipur) → Gurgaon plain."],
  ["Banganga", "Bairath hills → dries before the Yamuna. Arjun ki Ganga."],
  ["Ruparel", "Udaynath hills (Alwar) → Bharatpur. Moti Jheel."],
  ["Kakni", "Kotri (Jaisalmer) → Buj lake. Smallest, ~17 km."],
  ["Chambal", "Janapav (Mhow, MP) → Yamuna. 1,051 km. Only perennial river."],
  ["Banas", "Khamnor hills (Rajsamand) → Chambal. 512 km, all in Rajasthan."],
  ["Berach", "Gogunda hills (Udaipur) → Banas at Bigod. Starts as the Ayad."],
  ["Gambhir", "Sapotra (Karauli) → Yamuna. Panchna dam."],
];
const names = (v: View) => MAIN.map(([n]) => n).filter((n) => v === "all" || RIVER_LINES[n]!.system === v);
const shuffle = <T,>(a: T[]) =>
  a
    .map((x) => [Math.random(), x] as const)
    .sort((p, q) => p[0] - q[0])
    .map(([, x]) => x);
function newAsk(not?: string) {
  const right = shuffle(names("all").filter((n) => n !== not))[0]!;
  return { right, opts: shuffle([right, ...shuffle(names("all").filter((n) => n !== right)).slice(0, 3)]) };
}
const [X0, Y0] = P([69.2, 30.9]);
const [X1, Y1] = P([79.4, 22.2]);

/** Every river in the colour of its drainage system, with a "name the river" quiz. */
export default function RiverMap({ props }: DiagramProps) {
  const phone = usePhone();
  const [view, setView] = useState<View>((props?.view as View) ?? "all");
  const [sel, setSel] = useState<string | null>(null);
  const [quiz, setQuiz] = useState(false);
  const [ask, setAsk] = useState(() => newAsk());
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const shown: View = quiz ? "all" : view;
  const lit = quiz ? ask.right : sel;
  const mid = (n: string) => upTo(riverPoints(n), n === "Chambal" ? 0.62 : n === "Ghaggar" ? 0.6 : n === "Banganga" ? 0.3 : 0.5).slice(-1)[0]!;
  const answer = (n: string) => {
    if (got) return;
    setGot(n);
    setScore(([r, t]) => [r + Number(n === ask.right), t + 1]);
  };
  return (
    <DiagramFrame
      title="Rivers of Rajasthan"
      controls={
        <button
          type="button"
          className="btn small"
          onClick={() => {
            setQuiz(!quiz);
            setAsk(newAsk());
            setGot(null);
            setSel(null);
            setScore([0, 0]);
          }}
        >
          {quiz ? "Explore" : "Start quiz"}
        </button>
      }
      info={
        quiz ? (
          <div className="stack" style={{ gap: 8 }}>
            <div className="row">
              <strong>Which river is lit up?</strong>
              <span className="spacer" />
              <span className="chip">
                {score[0]}/{score[1]}
              </span>
            </div>
            <div className="row" style={{ gap: 6 }}>
              {ask.opts.map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`btn small${got && n === ask.right ? " primary" : ""}`}
                  style={got === n && n !== ask.right ? { borderColor: "var(--bad)", color: "var(--bad)" } : undefined}
                  onClick={() => answer(n)}
                >
                  {n}
                </button>
              ))}
            </div>
            {got && (
              <div className="row">
                <span className={`chip ${got === ask.right ? "good" : "bad"}`}>{got === ask.right ? "Right" : `No, it is the ${ask.right}`}</span>
                <span>{MAIN.find(([n]) => n === ask.right)![1]}</span>
                <button
                  type="button"
                  className="btn small primary"
                  onClick={() => {
                    setAsk(newAsk(ask.right));
                    setGot(null);
                  }}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        ) : sel ? (
          <span>
            <strong>{sel}</strong> ({SYSTEMS[RIVER_LINES[sel]!.system].name}) - {MAIN.find(([n]) => n === sel)![1]}
          </span>
        ) : view === "all" ? (
          <span className="muted">Orange = Arabian Sea 17%, yellow-brown = inland 60%, blue = Bay of Bengal 23%. Dotted = Aravalli, the water divide.</span>
        ) : (
          <span>
            <strong>
              {SYSTEMS[view].name}: {SYSTEMS[view].share} of the area.
            </strong>{" "}
            The water ends in {SYSTEMS[view].end}.
          </span>
        )
      }
    >
      {!quiz && (
        <div className="row" style={{ marginBottom: 8 }}>
          <Seg<View>
            label="System"
            value={view}
            onChange={(v) => {
              setView(v);
              setSel(null);
            }}
            options={[
              ["all", "All"],
              ["AS", phone ? "Arabian" : "Arabian Sea"],
              ["IN", "Inland"],
              ["BB", phone ? "Bengal" : "Bay of Bengal"],
            ]}
          />
        </div>
      )}
      <svg
        viewBox={`${X0} ${Y0} ${X1 - X0} ${Y1 - Y0}`}
        role="img"
        aria-label="Map of the rivers of Rajasthan"
        style={{ maxHeight: 540, borderRadius: 10, background: "var(--sea)" }}
      >
        <Land />
        <polyline
          points={toLine(ARAVALLI_LINE.map(P))}
          fill="none"
          stroke="var(--aravalli)"
          strokeWidth={8}
          strokeDasharray="1 13"
          strokeLinecap="round"
          pointerEvents="none"
        />
        {Object.entries(RIVER_LINES)
          .filter(([n]) => n !== "Yamuna")
          .map(([n, r]) => {
            const big = !INTO[n] || n === "Banas" || n === "Berach";
            const tappable = !quiz && MAIN.some(([m]) => m === n);
            const on = lit === n;
            const dim = (shown !== "all" && r.system !== shown) || (lit !== null && !on);
            const pts = toLine(riverPoints(n));
            return (
              <g key={n} className={tappable ? "hot" : undefined} opacity={dim ? 0.22 : 1} onClick={() => tappable && setSel(on ? null : n)}>
                {tappable && <polyline points={pts} fill="none" stroke="transparent" strokeWidth={22} />}
                <polyline
                  points={pts}
                  fill="none"
                  stroke={on ? "var(--accent)" : SYSTEMS[r.system].color}
                  strokeWidth={on ? 9 : (big ? 4 : 1.8) * (phone ? 1.4 : 1)}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
        {!phone &&
          !quiz &&
          names(view).map((n) => {
            const [x, y] = mid(n);
            return (
              <text
                key={n}
                x={x}
                y={n === "Gambhir" ? y + 18 : y - 6}
                textAnchor="middle"
                className="svg-label"
                pointerEvents="none"
                style={{ fontSize: sel === n ? 18 : 13, strokeWidth: 4 }}
              >
                {n}
              </text>
            );
          })}
        {phone && !quiz && sel && <PhoneLabel x={mid(sel)[0]} y={mid(sel)[1]} text={sel} left={X0} right={X1} />}
      </svg>
      {phone && !quiz && (
        <PickChips items={names(view).map((n) => [n, n])} colors={names(view).map((n) => SYSTEMS[RIVER_LINES[n]!.system].color)} value={sel} onPick={setSel} />
      )}
    </DiagramFrame>
  );
}

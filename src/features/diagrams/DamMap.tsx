import { useState } from "react";
import { INTO, RIVER_LINES, SYSTEMS, type StopKind } from "@/content/geo/rivers";
import { DiagramFrame, PhoneLabel, PickChips, Seg, usePhone, type DiagramProps } from "./Frame";
import { Land, P, riverPoints, StopMark, toLine } from "./riverDraw";

type View = "dams" | "sangams" | "sites";
interface Dot {
  name: string;
  at: [number, number];
  clue: string;
  note: string;
  left?: boolean;
}
const d = (name: string, lon: number, lat: number, clue: string, note: string, left = false): Dot => ({ name, at: [lon, lat], clue, note, left });
const DOTS: Record<View, Dot[]> = {
  dams: [
    d("Mahi Bajaj Sagar", 74.55, 23.62, "LONGEST dam, 3,109 m", "On the Mahi, Banswara."),
    d("Jakham", 74.56, 24.2, "HIGHEST dam, 81 m", "On the Jakham, Pratapgarh, in Sitamata sanctuary."),
    d("Rana Pratap Sagar", 75.58, 24.93, "LARGEST dam by water stored", "On the Chambal, Rawatbhata (Chittorgarh)."),
    d("Kota barrage", 75.86, 25.2, "Chambal dam that makes no power", "Irrigation canals only."),
    d("Bisalpur", 75.47, 25.91, "Largest DRINKING-WATER project, largest concrete dam", "On the Banas, Tonk."),
    d("Panchna", 76.97, 26.6, "Largest EARTHEN dam", "On the Gambhir, Karauli."),
    d("Jawai", 73.15, 25.08, "'Amrit Sarovar of Marwar'", "On the Jawai, Pali. Largest dam of the west."),
    d("Jaswant Sagar", 73.72, 26.12, "Dam on the MAIN Luni", "Pichiyak, Jodhpur."),
    d("Hemawas", 73.38, 25.73, "Dam on the 'chemical river'", "On the Bandi, Pali.", true),
    d("Meja", 74.48, 25.36, "Dam on the Kothari", "Bhilwara."),
    d("Matrikundiya", 74.4, 25.06, "'Haridwar of Mewar'", "On the Banas, Chittorgarh.", true),
    d("Isarda", 76.17, 26.18, "Banas dam below Bisalpur", "Sawai Madhopur. To feed Ramgarh."),
    d("Ramgarh", 76.0, 27.05, "Jaipur's OLD water source", "On the Banganga.", true),
    d("Ajan", 77.48, 27.17, "Feeds Keoladeo bird park", "Bharatpur."),
    d("Som-Kamla-Amba", 73.8, 23.9, "Dam on the Som in Dungarpur", "Mahi system."),
  ],
  sangams: [
    d("Bigod", 74.93, 25.27, "Banas + Berach + Menali", "Bhilwara."),
    d("Rajmahal", 75.28, 25.73, "Banas + Khari + Dai", "Tonk."),
    d("Rameshwar Ghat", 76.74, 25.93, "Chambal + Banas + Seep", "Sawai Madhopur."),
    d("Beneshwar", 74.08, 23.68, "Som + Mahi + Jakham", "Dungarpur. Fair on Magh Purnima."),
    d("Samela", 76.18, 24.63, "Kalisindh + Ahu (two rivers), Gagron fort", "Jhalawar."),
  ],
  sites: [
    d("Kalibangan", 74.13, 29.47, "Old site on the Ghaggar", "Harappan, Hanumangarh."),
    d("Ganeshwar", 75.75, 27.68, "Old site on the Kantli", "Copper age, Sikar.", true),
    d("Bairath", 76.2, 27.36, "Old site on the Banganga", "Mauryan site, Viratnagar."),
    d("Jodhpura", 76.2, 27.78, "Old site on the Sabi", "Near Kotputli."),
    d("Noh", 77.42, 27.15, "Old site on the Ruparel", "Bharatpur."),
    d("Ahar", 73.72, 24.58, "Old site on the Ayad", "Udaipur."),
    d("Gilund", 73.95, 25.1, "Old site on the Banas itself", "Rajsamand."),
    d("Bagor", 74.38, 25.42, "Old site on the Kothari", "Bhilwara."),
    d("Tilwara", 72.1, 25.83, "Old site on the Luni", "Balotra. Mallinath cattle fair."),
  ],
};
const MARK: Record<View, StopKind> = { dams: "dam", sangams: "sangam", sites: "site" };
const [X0, Y0] = P([69.2, 30.4]);
const [X1, Y1] = P([78.9, 22.9]);
const pick = (v: View, not?: string) => {
  const pool = DOTS[v].filter((x) => x.name !== not);
  return pool[Math.floor(Math.random() * pool.length)]!;
};

/** Dams, meeting points and old sites, with a "tap the place" quiz for each. */
export default function DamMap({ props }: DiagramProps) {
  const phone = usePhone();
  const first = (props?.view as View) ?? "dams";
  const [view, setView] = useState<View>(first);
  const [sel, setSel] = useState<string | null>(null);
  const [quiz, setQuiz] = useState(false);
  const [ask, setAsk] = useState(() => pick(first));
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const reset = (v: View, q: boolean) => {
    setView(v);
    setQuiz(q);
    setSel(null);
    setGot(null);
    setAsk(pick(v));
    setScore([0, 0]);
  };
  const tap = (name: string) => {
    if (!quiz) return setSel(sel === name ? null : name);
    if (got) return;
    setGot(name);
    setScore(([r, t]) => [r + Number(name === ask.name), t + 1]);
  };
  const chosen = DOTS[view].find((x) => x.name === sel);
  return (
    <DiagramFrame
      title="Dams, sangams and old sites"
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
                    setAsk(pick(view, ask.name));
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
        <Seg<View>
          label="View"
          value={view}
          onChange={(v) => reset(v, quiz)}
          options={[
            ["dams", "Dams"],
            ["sangams", "Sangams"],
            ["sites", "Old sites"],
          ]}
        />
      </div>
      <svg
        viewBox={`${X0} ${Y0} ${X1 - X0} ${Y1 - Y0}`}
        role="img"
        aria-label={`Map of ${view}`}
        style={{ maxHeight: 540, borderRadius: 10, background: "var(--sea)" }}
      >
        <Land />
        <g pointerEvents="none">
          {Object.entries(RIVER_LINES)
            .filter(([n]) => n !== "Yamuna")
            .map(([n, r]) => (
              <polyline
                key={n}
                points={toLine(riverPoints(n))}
                fill="none"
                stroke={SYSTEMS[r.system].color}
                strokeWidth={INTO[n] && n !== "Banas" ? 1.6 : 3.2}
                opacity={0.6}
              />
            ))}
        </g>
        {DOTS[view].map((x) => {
          const [px, py] = P(x.at);
          const on = quiz ? got !== null && (x.name === ask.name || x.name === got) : sel === x.name;
          const bad = quiz && got === x.name && got !== ask.name;
          return (
            <g key={x.name} className="hot" onClick={() => tap(x.name)}>
              <circle cx={px} cy={py} r={phone ? 24 : 16} fill="transparent" />
              {on && <circle cx={px} cy={py} r={phone ? 22 : 17} fill={bad ? "var(--bad)" : "var(--accent)"} opacity={0.55} />}
              <StopMark kind={MARK[view]} x={px} y={py} r={phone ? 13 : 9} />
              {!phone && (!quiz || on) && (
                <text
                  x={px + (x.left ? -13 : 13)}
                  y={py + 5}
                  textAnchor={x.left ? "end" : "start"}
                  className="svg-label"
                  style={{ fontSize: 13, strokeWidth: 4 }}
                >
                  {x.name}
                </text>
              )}
            </g>
          );
        })}
        {phone &&
          DOTS[view]
            .filter((x) => (quiz ? got !== null && x.name === ask.name : x.name === sel))
            .map((x) => <PhoneLabel key={x.name} x={P(x.at)[0]} y={P(x.at)[1] - 10} text={x.name} left={X0} right={X1} />)}
      </svg>
      {phone && !quiz && <PickChips items={DOTS[view].map((x) => [x.name, x.name])} value={sel} onPick={setSel} />}
    </DiagramFrame>
  );
}

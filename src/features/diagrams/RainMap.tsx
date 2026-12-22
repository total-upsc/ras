import { useState } from "react";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { project } from "@/content/geo/types";
import { DiagramFrame, PhoneLabel, PickChips, Seg, usePhone, type DiagramProps } from "./Frame";

type View = "zones" | "isohyets" | "records";
const ZONES = [
  { id: "scanty", name: "Scanty 0-50 cm", color: "#d9a441", note: "West of the Aravalli." },
  { id: "medium", name: "Medium 50-80 cm", color: "#6fa86a", note: "Aravalli + eastern plain." },
  { id: "high", name: "Highest 80-120 cm", color: "#3f7fae", note: "Hadoti, Vagad and Mt Abu. The hills here lift the wet air." },
];
const WEST = ["Jaisalmer", "Barmer", "Bikaner", "Ganganagar", "Hanumangarh", "Churu", "Jhunjhunun", "Sikar", "Nagaur", "Jodhpur", "Jalor", "Pali"];
const WET = ["Kota", "Baran", "Jhalawar", "Banswara", "Dungarpur"];
const zoneOf = (d: string) => (WEST.includes(d) ? 0 : WET.includes(d) ? 2 : 1);

const LINES: { id: string; name: string; note: string; pts: [number, number][] }[] = [
  {
    id: "25",
    name: "25 cm isohyet",
    note: "Splits the desert: ARID to the west, SEMI-ARID to the east.",
    pts: [
      [71.1, 24.75],
      [71.6, 26.0],
      [72.6, 27.1],
      [73.5, 28.3],
      [74.1, 29.6],
    ],
  },
  {
    id: "50",
    name: "50 cm isohyet",
    note: "Runs along the Aravalli, cuts Rajasthan into two nearly equal halves, and is the eastern edge of the Thar.",
    pts: [
      [72.5, 24.5],
      [73.3, 25.3],
      [74.2, 26.2],
      [75.0, 27.0],
      [75.9, 28.1],
    ],
  },
];

const RECORDS: { id: string; name: string; lon: number; lat: number; clue: string; note: string }[] = [
  { id: "jhalawar", name: "Jhalawar", lon: 76.2, lat: 24.5, clue: "District with the MOST rain", note: "About 100 cm a year." },
  { id: "abu", name: "Mt Abu", lon: 72.72, lat: 24.6, clue: "PLACE with the most rain, and the coolest", note: "About 150 cm. Height keeps it cool." },
  {
    id: "jaisalmer",
    name: "Jaisalmer",
    lon: 71.15,
    lat: 27.05,
    clue: "Biggest DAY-NIGHT range and least rain (district)",
    note: "About 10 cm. Rain also varies the most here.",
  },
  { id: "sam", name: "Sam", lon: 70.35, lat: 26.75, clue: "PLACE with the least rain", note: "About 5 cm." },
  { id: "phalodi", name: "Phalodi", lon: 72.37, lat: 27.13, clue: "51 °C on 19 May 2016", note: "The hottest place." },
  {
    id: "churu",
    name: "Churu",
    lon: 74.95,
    lat: 28.3,
    clue: "Biggest SUMMER-WINTER range; most cold waves",
    note: "Hottest district, and coldest of the plains with Fatehpur.",
  },
  { id: "ganganagar", name: "Sri Ganganagar", lon: 73.75, lat: 29.6, clue: "Most dust storms, ~27 days a year", note: "Also gets much of the mawath." },
  { id: "barmer", name: "Barmer", lon: 71.4, lat: 25.75, clue: "The loo blows most here", note: "Hot, dry west wind: advection." },
  { id: "bikaner", name: "Bikaner", lon: 73.3, lat: 28.0, clue: "Most sand cyclones (bhabhulya)", note: "Air spins round a low-pressure centre." },
  { id: "banswara", name: "Banswara", lon: 74.4, lat: 23.5, clue: "The monsoon enters here ~25 June", note: "The Tropic of Cancer passes here too." },
];
const P = (lon: number, lat: number) => project(RAJ_FRAME, lon, lat);
const pick = (not?: string) => {
  const pool = RECORDS.filter((r) => r.id !== not);
  return pool[Math.floor(Math.random() * pool.length)]!;
};

/** Rain zones, the two isohyets, and a records map with a quiz. */
export default function RainMap({ props }: DiagramProps) {
  const phone = usePhone();
  const [view, setView] = useState<View>((props?.view as View) ?? "zones");
  const [quiz, setQuiz] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const [ask, setAsk] = useState(() => pick());
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const go = (v: View) => {
    setView(v);
    setQuiz(false);
    setSel(null);
    setGot(null);
  };
  const zone = ZONES.find((z) => z.id === sel);
  const lineSel = LINES.find((l) => l.id === sel);
  const rec = RECORDS.find((r) => r.id === sel);
  const tap = (id: string) => {
    if (!quiz) return setSel((s) => (s === id ? null : id));
    if (got) return;
    setGot(id);
    setScore((c) => ({ right: c.right + (id === ask.id ? 1 : 0), total: c.total + 1 }));
  };

  return (
    <DiagramFrame
      title="Rain and records"
      controls={
        view === "records" ? (
          <button
            type="button"
            className="btn small"
            onClick={() => {
              setQuiz(!quiz);
              setSel(null);
              setGot(null);
              setAsk(pick());
              setScore({ right: 0, total: 0 });
            }}
          >
            {quiz ? "Explore" : "Start quiz"}
          </button>
        ) : undefined
      }
      info={
        view === "zones" ? (
          <span>
            {zone ? (
              <>
                <strong>{zone.name}</strong> - {zone.note}
              </>
            ) : (
              <span className="muted">Rain falls from south-east to north-west (arrow). State average ~57.5 cm. Tap a colour.</span>
            )}
          </span>
        ) : view === "isohyets" ? (
          <span>
            {lineSel ? (
              <>
                <strong>{lineSel.name}</strong> - {lineSel.note}
              </>
            ) : (
              <span className="muted">An isohyet joins places of equal rain. Lines are approximate. Tap one.</span>
            )}
          </span>
        ) : quiz ? (
          <div className="row">
            <strong>Tap: {ask.clue}</strong>
            {got && (
              <>
                <span className={`chip ${got === ask.id ? "good" : "bad"}`}>{got === ask.id ? "Right" : `No, it is ${ask.name}`}</span>
                <button
                  type="button"
                  className="btn small primary"
                  onClick={() => {
                    setAsk(pick(ask.id));
                    setGot(null);
                  }}
                >
                  Next
                </button>
              </>
            )}
            <span className="spacer" />
            <span className="chip">
              {score.right}/{score.total}
            </span>
          </div>
        ) : rec ? (
          <span>
            <strong>{rec.name}</strong> - {rec.clue}. {rec.note}
          </span>
        ) : (
          <span className="muted">Every climate record on one map. Tap a dot, then start the quiz.</span>
        )
      }
    >
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg<View>
          label="View"
          value={view}
          onChange={go}
          options={[
            ["zones", "Rain zones"],
            ["isohyets", "Isohyets"],
            ["records", "Records"],
          ]}
        />
      </div>
      <svg viewBox={`0 0 ${RAJ_FRAME.width} ${RAJ_FRAME.height}`} role="img" aria-label={`Rajasthan map: ${view}`}>
        <defs>
          <marker id="rm-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0L10,5L0,10Z" fill="var(--ink)" />
          </marker>
        </defs>
        {RAJ_DISTRICTS.map((d) => {
          const z = ZONES[zoneOf(d.name)]!;
          return (
            <path
              key={d.name}
              d={d.d}
              className={view === "zones" ? "hot" : undefined}
              fill={view === "zones" ? z.color : "var(--land)"}
              fillOpacity={view === "zones" && sel && sel !== z.id ? 0.3 : 0.92}
              stroke="var(--surface)"
              onClick={() => view === "zones" && tap(z.id)}
            >
              <title>{d.name}</title>
            </path>
          );
        })}
        {view === "zones" && (
          <>
            <line x1={450} y1={400} x2={175} y2={215} stroke="var(--ink)" strokeWidth={4} markerEnd="url(#rm-arrow)" pointerEvents="none" />
            <text x={440} y={436} textAnchor="middle" className="svg-label" pointerEvents="none" style={{ fontSize: phone ? 24 : 15, strokeWidth: 4 }}>
              more rain
            </text>
            <text x={160} y={200} textAnchor="middle" className="svg-label" pointerEvents="none" style={{ fontSize: phone ? 24 : 15, strokeWidth: 4 }}>
              less rain
            </text>
          </>
        )}
        {view === "isohyets" &&
          LINES.map((l, i) => {
            const pts = l.pts.map((p) => P(...p).join(",")).join(" ");
            const end = P(...l.pts[l.pts.length - 1]!);
            return (
              <g key={l.id} className="hot" onClick={() => tap(l.id)} opacity={sel && sel !== l.id ? 0.4 : 1}>
                <polyline points={pts} fill="none" stroke="transparent" strokeWidth={28} />
                <polyline points={pts} fill="none" stroke={i ? "var(--info)" : "var(--warn)"} strokeWidth={5} strokeLinecap="round" strokeDasharray="12 7" />
                <text x={end[0] + 6} y={end[1] - 8} className="svg-label" style={{ fontSize: phone ? 24 : 15, strokeWidth: 4 }}>
                  {l.id} cm
                </text>
              </g>
            );
          })}
        {view === "isohyets" &&
          (
            [
              [70.7, 26.9, "ARID"],
              [73.2, 26.55, "SEMI-ARID"],
              [75.8, 25.5, "EASTERN HALF"],
            ] as const
          ).map(([lon, lat, t]) => {
            const [x, y] = P(lon, lat);
            return (
              <text key={t} x={x} y={y} textAnchor="middle" className="svg-label" pointerEvents="none" style={{ fontSize: phone ? 20 : 13, strokeWidth: 4 }}>
                {t}
              </text>
            );
          })}
        {view === "records" &&
          RECORDS.map((r) => {
            const [x, y] = P(r.lon, r.lat);
            const on = quiz ? got !== null && (r.id === ask.id || r.id === got) : sel === r.id;
            const bad = quiz && got === r.id && got !== ask.id;
            return (
              <g key={r.id} className="hot" transform={`translate(${x},${y})`} onClick={() => tap(r.id)}>
                <circle r={phone ? 26 : 16} fill="transparent" />
                <circle
                  r={(on ? 9 : 7) * (phone ? 1.6 : 1)}
                  fill={bad ? "var(--bad)" : on ? "var(--accent)" : "var(--ink)"}
                  stroke="var(--surface)"
                  strokeWidth={2}
                />
                {!phone && (!quiz || on) && (
                  <text y={-13} textAnchor="middle" className="svg-label" style={{ fontSize: 14, strokeWidth: 4 }}>
                    {r.name}
                  </text>
                )}
              </g>
            );
          })}
        {phone &&
          view === "records" &&
          RECORDS.filter((r) => (quiz ? got !== null && r.id === ask.id : r.id === sel)).map((r) => {
            const [x, y] = P(r.lon, r.lat);
            return <PhoneLabel key={r.id} x={x} y={y} text={r.name} left={0} right={RAJ_FRAME.width} />;
          })}
      </svg>
      {view === "zones" && <PickChips items={ZONES.map((z) => [z.id, z.name])} colors={ZONES.map((z) => z.color)} value={sel} onPick={setSel} />}
      {phone && view === "records" && !quiz && <PickChips items={RECORDS.map((r) => [r.id, r.name])} value={sel} onPick={setSel} />}
    </DiagramFrame>
  );
}

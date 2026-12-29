import { useState } from "react";
import { ARAVALLI_LINE } from "@/content/geo/rajasthan";
import { INDIA_FRAME, INDIA_STATES } from "@/content/geo/maps.generated";
import { project } from "@/content/geo/types";
import { DiagramFrame, lerp, PickChips, Seg, usePhone, type DiagramProps } from "./Frame";

type View = "dates" | "branches" | "winter";
type Pt = [number, number];
const P = (lon: number, lat: number) => project(INDIA_FRAME, lon, lat);
const path = (pts: Pt[]) => pts.map((p) => P(...p).join(",")).join(" ");

// Northern edge of the monsoon on each date (approximate); everything south-east of it is wet.
const STEPS: { date: string; text: string; edge: Pt[] }[] = [
  {
    date: "1 June",
    text: "The monsoon reaches KERALA. (It touched the Andamans around 20-22 May.)",
    edge: [
      [66, 9],
      [76, 10.5],
      [80, 10],
      [87, 16],
      [92, 22],
    ],
  },
  {
    date: "10 June",
    text: "Mumbai side and the north-east are covered.",
    edge: [
      [66, 17.5],
      [73, 19],
      [78, 17.5],
      [84, 20],
      [88, 25.5],
      [92, 29],
    ],
  },
  {
    date: "15 June",
    text: "Central India. Rajasthan is still waiting in the heat.",
    edge: [
      [66, 20.5],
      [73, 21],
      [78, 21.5],
      [84, 24.5],
      [88, 28],
      [92, 30],
    ],
  },
  {
    date: "25 June",
    text: "It ENTERS RAJASTHAN from Banswara-Dungarpur, in the south.",
    edge: [
      [66, 22.5],
      [72, 23.7],
      [74.5, 24.6],
      [78, 26],
      [82, 29],
      [92, 30],
    ],
  },
  {
    date: "8 July",
    text: "All India is covered, west Rajasthan among the last.",
    edge: [
      [66, 37.5],
      [92, 37.5],
    ],
  },
  {
    date: "17 Sept",
    text: "The RETREAT begins from WEST RAJASTHAN: late to come, first to go.",
    edge: [
      [66, 24],
      [70.8, 25],
      [73.5, 28],
      [75, 31],
      [76, 37.5],
      [92, 37.5],
    ],
  },
  {
    date: "30 Sept",
    text: "Rajasthan is dry again. October brings Kartik heat.",
    edge: [
      [66, 21],
      [72, 22.3],
      [77.5, 24.5],
      [79.5, 29],
      [80, 37.5],
      [92, 37.5],
    ],
  },
  {
    date: "15 Oct",
    text: "The monsoon has left most of India.",
    edge: [
      [66, 14],
      [74, 15],
      [80, 17],
      [85, 20.5],
      [92, 24],
    ],
  },
];

type Arrow = { id: string; name: string; sea: "a" | "b"; pts: Pt[]; note: string };
const ARROWS: Arrow[] = [
  {
    id: "ghats",
    name: "Western Ghats",
    sea: "a",
    pts: [
      [67, 11],
      [70.5, 12.5],
      [74, 14],
    ],
    note: "Hits the Ghats, which stand ACROSS the wind: very heavy rain.",
  },
  {
    id: "narmada",
    name: "Narmada-Tapi",
    sea: "a",
    pts: [
      [67, 17],
      [72, 20.5],
      [79, 21.3],
    ],
    note: "Runs up the valleys to Nagpur.",
  },
  {
    id: "kutch",
    name: "Kutch - Rajasthan",
    sea: "a",
    pts: [
      [66.8, 21],
      [70, 23.2],
      [72.4, 26.2],
      [75.4, 30.6],
    ],
    note: "FIRST in Rajasthan but LITTLE rain: it runs parallel to the Aravalli, then on to Punjab and Himachal.",
  },
  {
    id: "ne",
    name: "North-east",
    sea: "b",
    pts: [
      [88.5, 14],
      [90, 19],
      [91.3, 25],
    ],
    note: "Meghalaya and Assam: the world's wettest hills.",
  },
  {
    id: "ganga",
    name: "Ganga plain: purvai",
    sea: "b",
    pts: [
      [86.5, 16],
      [88, 22.5],
      [84.5, 25.6],
      [76.6, 27],
    ],
    note: "Turns WEST up the Ganga plain and gives Rajasthan MOST of its rain, east of the Aravalli.",
  },
];

const STOPS: [number, string, string][] = [
  [60, "Mediterranean Sea", "A low-pressure storm is born over the Mediterranean Sea."],
  [205, "Iran", "The subtropical WESTERLY JET pushes it east over Iran."],
  [330, "Afghanistan", "It crosses Afghanistan and drops snow on the mountains."],
  [440, "Pakistan", "Over Pakistan it is close to our border."],
  [540, "NW Rajasthan", "MAWATH: light winter rain in Sri Ganganagar, Hanumangarh and Bikaner. Golden drops for wheat. Icy winds follow: the COLD WAVE."],
];

function Winter() {
  const phone = usePhone();
  const [t, setT] = useState(0);
  const i = Math.min(STOPS.length - 1, Math.floor(t));
  const x = i === STOPS.length - 1 ? STOPS[i]![0] : lerp(STOPS[i]![0], STOPS[i + 1]![0], t - i);
  const near = Math.round(t);
  const raining = near === STOPS.length - 1;
  return (
    <>
      <svg viewBox="0 0 600 250" role="img" aria-label="A western disturbance travels from the Mediterranean to Rajasthan">
        <rect width={600} height={250} rx={8} fill="var(--land)" />
        <path d="M0,95 Q60,70 118,100 T122,190 Q60,205 0,185Z" fill="var(--sea)" />
        <path d="M385,70 L430,30 L470,64 L510,24 L560,62 L600,36 V84 H385Z" fill="#b9c4cc" stroke="var(--ink-3)" />
        <path d="M430,30 l-12,11 h23z M510,24 l-13,13 h26z" fill="#fff" />
        <text x={540} y={106} textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 22 : undefined }}>
          Himalaya
        </text>
        <path d="M20,78 Q200,30 330,92 T590,118" fill="none" stroke="var(--info)" strokeWidth={3} strokeDasharray="10 7">
          <animate attributeName="stroke-dashoffset" from="34" to="0" dur="1.2s" repeatCount="indefinite" />
        </path>
        <text x={205} y={48} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 22 : 12 }}>
          westerly jet →
        </text>
        {STOPS.map(([sx, name], k) => (
          <g key={name} className="hot" onClick={() => setT(k)}>
            <circle cx={sx} cy={196} r={16} fill="transparent" />
            <circle cx={sx} cy={196} r={6} fill={k === near ? "var(--accent)" : "var(--ink-3)"} />
            {(!phone || k === near) && (
              <text
                x={Math.max(phone ? 125 : 70, Math.min(phone ? 505 : 530, sx))}
                y={226}
                textAnchor="middle"
                className="svg-label"
                style={{ fontSize: phone ? 24 : 12 }}
              >
                {name}
              </text>
            )}
          </g>
        ))}
        <g transform={`translate(${x},140)`}>
          <g fill="none" stroke="var(--ink)" strokeWidth={3}>
            <path d="M-20,4 A20,20 0 1 1 8,18" />
            <path d="M12,-4 A12,12 0 1 1 -6,-10" />
          </g>
          <text y={phone ? 8 : 5} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 22 : undefined }}>
            L
          </text>
          {raining &&
            [-18, -6, 6, 18].map((d, k) => (
              <line key={d} x1={d} x2={d - 4} y1={24} y2={36} stroke="var(--info)" strokeWidth={3} strokeLinecap="round">
                <animate attributeName="opacity" values="0;1;0" dur="1s" begin={`${k * 0.2}s`} repeatCount="indefinite" />
              </line>
            ))}
        </g>
      </svg>
      <input
        type="range"
        min={0}
        max={STOPS.length - 1}
        step={0.05}
        value={t}
        onChange={(e) => setT(Number(e.target.value))}
        aria-label="Move the storm east"
      />
      <div className="diagram-info">
        <strong>{STOPS[near]![1]}</strong> - {STOPS[near]![2]}
      </div>
    </>
  );
}

/** Monsoon dates, its two branches, and the winter storms that bring mawath. */
export default function MonsoonMap({ props }: DiagramProps) {
  const phone = usePhone();
  const [view, setView] = useState<View>((props?.view as View) ?? "dates");
  const [step, setStep] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const s = STEPS[step]!;
  const arrow = ARROWS.find((a) => a.id === sel);
  const big = phone ? 32 : 17;
  const tag = (lon: number, lat: number, text: string, anchor: "start" | "middle" | "end" = "middle") => {
    const [x, y] = P(lon, lat);
    return (
      <text key={text} x={x} y={y} textAnchor={anchor} className="svg-label" pointerEvents="none" style={{ fontSize: big, strokeWidth: big / 4 }}>
        {text}
      </text>
    );
  };

  return (
    <DiagramFrame
      title={view === "winter" ? "Where winter rain comes from" : "The monsoon"}
      info={
        view === "winter" ? undefined : view === "dates" ? (
          <span>
            <strong>{s.date}</strong> - {s.text}
          </span>
        ) : arrow ? (
          <span>
            <strong>{arrow.name}</strong> ({arrow.sea === "a" ? "Arabian Sea branch" : "Bay of Bengal branch"}) - {arrow.note}
          </span>
        ) : (
          <span className="muted">Orange = Arabian Sea branch, blue = Bay of Bengal branch, brown = Aravalli. Tap an arrow or a name.</span>
        )
      }
    >
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg<View>
          label="View"
          value={view}
          onChange={setView}
          options={[
            ["dates", "Dates"],
            ["branches", "Branches"],
            ["winter", "Winter rain"],
          ]}
        />
      </div>
      {view === "winter" ? (
        <Winter />
      ) : (
        <>
          <svg viewBox="0 0 740 720" role="img" aria-label={view === "dates" ? `Monsoon on ${s.date}` : "Branches of the monsoon"} style={{ maxHeight: 560 }}>
            <defs>
              <clipPath id="mm-india">
                {INDIA_STATES.map((st) => (
                  <path key={st.name} d={st.d} />
                ))}
              </clipPath>
              {(["a", "b"] as const).map((k) => (
                <marker key={k} id={`mm-${k}`} viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.6" markerHeight="3.6" orient="auto">
                  <path d="M0,0L10,5L0,10Z" fill={k === "a" ? "#d9772b" : "#2f78b7"} />
                </marker>
              ))}
            </defs>
            <rect width={740} height={720} rx={8} fill="var(--sea)" opacity={0.45} />
            {INDIA_STATES.map((st) => (
              <path
                key={st.name}
                d={st.d}
                fill={view === "branches" && st.name === "Rajasthan" ? "var(--thar)" : "var(--land)"}
                stroke="var(--surface)"
                strokeWidth={0.8}
              />
            ))}
            {view === "dates" && (
              <>
                <polygon
                  points={`${path(s.edge)} ${path([
                    [98, s.edge[s.edge.length - 1]![1]],
                    [98, 5],
                    [66, 5],
                  ])}`}
                  fill="#2f78b7"
                  fillOpacity={0.62}
                  clipPath="url(#mm-india)"
                />
                <path d={INDIA_STATES.find((x) => x.name === "Rajasthan")!.d} fill="none" stroke="var(--accent)" strokeWidth={3} />
                {tag(73.9, 26.6, "Rajasthan")}
                {step === 0 && tag(75.3, 9.2, "Kerala", "end")}
              </>
            )}
            {view === "branches" && (
              <>
                <polyline points={path(ARAVALLI_LINE as Pt[])} fill="none" stroke="var(--aravalli)" strokeWidth={9} strokeLinecap="round" />
                {tag(66.4, 14.8, "Arabian Sea", "start")}
                {tag(86.8, 11.6, "Bay of Bengal")}
                {ARROWS.map((a) => (
                  <g key={a.id} className="hot" opacity={sel && sel !== a.id ? 0.3 : 1} onClick={() => setSel((v) => (v === a.id ? null : a.id))}>
                    <polyline points={path(a.pts)} fill="none" stroke="transparent" strokeWidth={34} />
                    <polyline
                      points={path(a.pts)}
                      fill="none"
                      stroke={a.sea === "a" ? "#d9772b" : "#2f78b7"}
                      strokeWidth={7}
                      strokeLinejoin="round"
                      strokeDasharray="16 7"
                      markerEnd={`url(#mm-${a.sea})`}
                    >
                      <animate attributeName="stroke-dashoffset" from="46" to="0" dur="1.6s" repeatCount="indefinite" />
                    </polyline>
                  </g>
                ))}
              </>
            )}
          </svg>
          {view === "dates" ? (
            <>
              <input type="range" min={0} max={STEPS.length - 1} step={1} value={step} onChange={(e) => setStep(Number(e.target.value))} aria-label="Date" />
              <div className="row faint" style={{ justifyContent: "space-between" }}>
                <span>1 June</span>
                <span>15 October</span>
              </div>
            </>
          ) : (
            <PickChips
              items={ARROWS.map((a) => [a.id, a.name])}
              colors={ARROWS.map((a) => (a.sea === "a" ? "#d9772b" : "#2f78b7"))}
              value={sel}
              onPick={setSel}
            />
          )}
        </>
      )}
    </DiagramFrame>
  );
}

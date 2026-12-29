import { useState, type ReactNode } from "react";
import { DiagramFrame, Seg, type DiagramProps } from "./Frame";

export type DuneId = "barkhan" | "transverse" | "linear" | "parabolic" | "seif" | "star" | "coppice" | "network" | "barrier";
type Wind = "right" | "parallel" | "other";

interface Dune {
  id: DuneId;
  name: string;
  wind: Wind;
  what: string;
  where: string;
  tag?: string;
}

const DUNES: Dune[] = [
  {
    id: "barkhan",
    name: "Barkhan",
    wind: "right",
    what: "Crescent, horns DOWN-wind, 10-20 m. Forms where sand is less and wind blows from one side.",
    where: "Churu (Bhaleri), Bikaner, Ganganagar",
    tag: "most moving",
  },
  {
    id: "transverse",
    name: "Transverse",
    wind: "right",
    what: "Long ridges at right angles to the wind.",
    where: "Bikaner, Sri Ganganagar, Churu",
    tag: "most stable",
  },
  {
    id: "linear",
    name: "Linear / longitudinal",
    wind: "parallel",
    what: "Long ridges parallel to a strong steady wind.",
    where: "Jaisalmer; Luni, Jawai, Ghaggar basins",
  },
  {
    id: "parabolic",
    name: "Parabolic",
    wind: "right",
    what: "Hair-pin; horns UP-wind, held back by bushes - the opposite of a barkhan.",
    where: "All desert districts west of the Aravalli",
    tag: "most common",
  },
  { id: "seif", name: "Seif", wind: "parallel", what: "A barkhan with one long arm, made when the wind changes.", where: "Jaisalmer, Barmer, Bikaner" },
  { id: "star", name: "Star", wind: "other", what: "3 or more arms; wind from many sides.", where: "Jaisalmer (Mohangarh, Pokaran), Suratgarh (Ganganagar)" },
  { id: "coppice", name: "Shrub coppice (Nebkha)", wind: "other", what: "Small sand mounds round bushes.", where: "Jaisalmer, Bikaner, Barmer" },
  {
    id: "network",
    name: "Network",
    wind: "other",
    what: "Dune ridges joined in a mesh.",
    where: "Class: Jaisalmer-Bikaner-Barmer; many books: north-east (Hanumangarh)",
  },
  { id: "barrier", name: "Barrier", wind: "other", what: "Sand piled up against a hill that blocks the wind.", where: "Ajmer - Pushkar, Budha Pushkar" },
];

const SAND = "#e3b765";
const EDGE = "#a87a2c";
const bush = (x: number, y: number) => <circle key={`${x}-${y}`} cx={x} cy={y} r={5} fill="#4f8a3c" />;

export function Shape({ id }: { id: DuneId }): ReactNode {
  const s = { fill: SAND, stroke: EDGE, strokeWidth: 1.2 };
  switch (id) {
    case "barkhan":
      return <path d="M82,12 C28,16 28,64 82,68 C58,56 54,24 82,12Z" {...s} />;
    case "parabolic":
      return (
        <>
          <path d="M44,12 C100,16 100,64 44,68 C70,56 74,24 44,12Z" {...s} />
          {bush(44, 14)}
          {bush(44, 66)}
        </>
      );
    case "transverse":
      return (
        <>
          {[44, 70, 96].map((x) => (
            <path key={x} d={`M${x},8 q8,16 0,32 q-8,16 0,32`} fill="none" stroke={EDGE} strokeWidth={7} strokeLinecap="round" opacity={0.85} />
          ))}
        </>
      );
    case "linear":
      return (
        <>
          {[20, 40, 60].map((y) => (
            <path key={y} d={`M34,${y} L114,${y}`} stroke={EDGE} strokeWidth={7} strokeLinecap="round" opacity={0.85} />
          ))}
        </>
      );
    case "seif":
      return <path d="M60,14 C26,18 26,62 60,66 C48,52 48,30 66,24 L116,30 C96,22 80,14 60,14Z" {...s} />;
    case "star":
      return <path d="M75,8 L82,32 L108,26 L88,44 L104,66 L78,54 L66,74 L64,50 L40,50 L60,38 L48,16 L70,30Z" {...s} />;
    case "coppice":
      return (
        <>
          {[
            [45, 30],
            [80, 22],
            [100, 52],
            [60, 60],
          ].map(([x, y]) => (
            <g key={`${x}`}>
              <ellipse cx={x! + 6} cy={y! + 4} rx={13} ry={7} {...s} />
              {bush(x!, y!)}
            </g>
          ))}
        </>
      );
    case "network":
      return (
        <g stroke={EDGE} strokeWidth={5} opacity={0.85} fill="none" strokeLinecap="round">
          <path d="M34,14 L110,22 M30,40 L112,44 M36,66 L108,62" />
          <path d="M48,10 L44,70 M74,12 L78,68 M100,14 L96,66" />
        </g>
      );
    case "barrier":
      return (
        <>
          <path d="M84,70 L104,14 L124,70Z" fill="#a08870" stroke="#6d5a48" />
          <path d="M40,70 C60,66 76,52 92,44 L86,70Z" {...s} />
        </>
      );
  }
}

const Card = ({ id, wind = true }: { id: DuneId; wind?: boolean }) => (
  <svg viewBox="0 0 130 80" style={{ width: "100%", height: 84 }} aria-hidden="true">
    {wind && (
      <g stroke="var(--info)" strokeWidth={1.6} fill="var(--info)">
        <line x1={4} y1={40} x2={24} y2={40} />
        <path d="M24,36 L30,40 L24,44Z" />
        <text x={4} y={32} style={{ font: "600 8px var(--font)", fill: "var(--info)", stroke: "none" }}>
          wind
        </text>
      </g>
    )}
    <Shape id={id} />
  </svg>
);

type Mode = "explore" | "quiz";
type Filter = "all" | "right" | "parallel";

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)]!;
function makeQuiz(prev?: DuneId) {
  const ans = pick(DUNES.filter((d) => d.id !== prev));
  const others = DUNES.filter((d) => d.id !== ans.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  return { ans, opts: [ans, ...others].sort(() => Math.random() - 0.5) };
}

/** The 9 dune types as drawings: learn them, filter by wind relation, then name them from the shape. */
export default function DuneTypes({ props }: DiagramProps) {
  const [mode, setMode] = useState<Mode>("explore");
  const [filter, setFilter] = useState<Filter>((props?.filter as Filter) ?? "all");
  const [sel, setSel] = useState<DuneId | null>((props?.show as DuneId) ?? null);
  const [q, setQ] = useState(() => makeQuiz());
  const [chosen, setChosen] = useState<DuneId | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const d = DUNES.find((x) => x.id === sel);
  const shown = DUNES.filter((x) => filter === "all" || x.wind === filter);

  const answer = (id: DuneId) => {
    if (chosen) return;
    setChosen(id);
    setScore((s) => ({ right: s.right + (id === q.ans.id ? 1 : 0), total: s.total + 1 }));
  };

  return (
    <DiagramFrame
      title="Types of sand dunes"
      controls={
        <Seg<Mode>
          label="Mode"
          value={mode}
          onChange={(m) => {
            setMode(m);
            setChosen(null);
          }}
          options={[
            ["explore", "Explore"],
            ["quiz", "Quiz"],
          ]}
        />
      }
      info={
        mode === "quiz" ? (
          <div className="row">
            {chosen ? (
              <>
                <span className={`chip ${chosen === q.ans.id ? "good" : "bad"}`}>{chosen === q.ans.id ? "Right" : `No - it is ${q.ans.name}`}</span>
                <span className="muted">{q.ans.what}</span>
                <button
                  type="button"
                  className="btn small primary"
                  onClick={() => {
                    setQ(makeQuiz(q.ans.id));
                    setChosen(null);
                  }}
                >
                  Next
                </button>
              </>
            ) : (
              <strong>Which dune is this? (wind blows from the left)</strong>
            )}
            <span className="spacer" />
            <span className="chip">
              {score.right}/{score.total}
            </span>
          </div>
        ) : d ? (
          <span>
            <strong>
              {d.name}
              {d.tag ? ` - ${d.tag.toUpperCase()}` : ""}
            </strong>{" "}
            ({d.wind === "right" ? "right angle to wind" : d.wind === "parallel" ? "parallel to wind" : "other"}). {d.what} Where: {d.where}.
          </span>
        ) : (
          <span className="muted">PTB: most common Parabolic, most stable Transverse, most moving Barkhan. Tap a card.</span>
        )
      }
    >
      {mode === "quiz" ? (
        <div className="stack">
          <div className="card" style={{ maxWidth: 320, margin: "0 auto", width: "100%", boxShadow: "none" }}>
            <Card id={q.ans.id} />
          </div>
          <div className="grid-2">
            {q.opts.map((o) => (
              <button
                key={o.id}
                type="button"
                className={`btn ${chosen ? (o.id === q.ans.id ? "primary" : o.id === chosen ? "" : "") : ""}`}
                style={{
                  opacity: chosen && o.id !== q.ans.id && o.id !== chosen ? 0.5 : 1,
                  borderColor: chosen === o.id && o.id !== q.ans.id ? "var(--bad)" : undefined,
                }}
                onClick={() => answer(o.id)}
              >
                {o.name}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="row" style={{ marginBottom: 8 }}>
            <Seg<Filter>
              label="Show"
              value={filter}
              onChange={setFilter}
              options={[
                ["all", "All 9"],
                ["right", "Right angle to wind"],
                ["parallel", "Parallel to wind"],
              ]}
            />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 10 }}>
            {shown.map((x) => (
              <button
                key={x.id}
                type="button"
                className="card"
                onClick={() => setSel((s) => (s === x.id ? null : x.id))}
                style={{ padding: 8, cursor: "pointer", boxShadow: "none", borderColor: sel === x.id ? "var(--accent)" : undefined, textAlign: "center" }}
              >
                <Card id={x.id} />
                <div style={{ fontWeight: 700 }}>{x.name}</div>
                {x.tag && <div className="faint">{x.tag}</div>}
              </button>
            ))}
          </div>
        </>
      )}
    </DiagramFrame>
  );
}

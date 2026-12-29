import { useState } from "react";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { project } from "@/content/geo/types";
import { DiagramFrame, Seg, type DiagramProps, usePhone, PhoneLabel, PickChips } from "./Frame";

type Kind = "dune" | "water" | "rann" | "time" | "other";

interface Place {
  id: string;
  name: string;
  lon: number;
  lat: number;
  kind: Kind;
  note: string;
}

// Placed by approximate lat/long.
const PLACES: Place[] = [
  { id: "bhaleri", name: "Bhaleri", lon: 75.03, lat: 28.68, kind: "dune", note: "Churu - classic BARKHAN dunes." },
  { id: "pushkar", name: "Pushkar", lon: 74.55, lat: 26.49, kind: "dune", note: "Ajmer - BARRIER dunes piled against the Aravalli." },
  { id: "suratgarh", name: "Suratgarh", lon: 73.9, lat: 29.32, kind: "dune", note: "Sri Ganganagar (not Bikaner) - STAR dunes." },
  { id: "ramgarh", name: "Ramgarh", lon: 70.62, lat: 27.37, kind: "other", note: "Jaisalmer - rocky HAMADA desert (with Pokaran, Lodurva)." },
  { id: "mohangarh", name: "Mohangarh", lon: 71.23, lat: 27.28, kind: "water", note: "North end of the LATHI SERIES; also star dunes." },
  {
    id: "pokaran",
    name: "Pokaran",
    lon: 71.92,
    lat: 26.92,
    kind: "water",
    note: "South end of the Lathi series; Rann; nuclear tests 1974, 1998; firing range.",
  },
  { id: "chandan", name: "Chandan", lon: 71.4, lat: 26.97, kind: "water", note: "Most tube wells - 'water pot of the Thar'; firing range." },
  { id: "bap", name: "Bap", lon: 72.35, lat: 27.37, kind: "time", note: "Phalodi - Bap RANN and Permo-Carboniferous BOULDER CLAY (glacier)." },
  { id: "akal", name: "Akal", lon: 70.75, lat: 26.82, kind: "time", note: "Near Jaisalmer - JURASSIC wood fossils (~18 crore years)." },
  { id: "chhapar", name: "Tal Chhapar", lon: 74.43, lat: 27.8, kind: "rann", note: "Churu - a Rann (Shekhawati)." },
  { id: "sambhar", name: "Sambhar", lon: 75.08, lat: 26.92, kind: "rann", note: "Salt lake - a BOLSON (basin closed in by hills)." },
  { id: "didwana", name: "Didwana", lon: 74.57, lat: 27.4, kind: "rann", note: "Salt lake of the Nagauri upland." },
  { id: "pachpadra", name: "Pachpadra", lon: 72.05, lat: 25.92, kind: "rann", note: "Balotra - brine (salt) lake." },
  { id: "kolayat", name: "Kolayat", lon: 73.0, lat: 27.84, kind: "other", note: "Bikaner - OASIS (lake)." },
  { id: "gadisar", name: "Gadisar", lon: 70.91, lat: 26.92, kind: "other", note: "Jaisalmer - OASIS (lake)." },
  { id: "mahajan", name: "Mahajan", lon: 73.83, lat: 28.78, kind: "other", note: "Bikaner - field firing range." },
  { id: "cazri", name: "Jodhpur", lon: 73.02, lat: 26.29, kind: "other", note: "CAZRI - Central Arid Zone Research Institute." },
];

// label offsets for the crowded Jaisalmer cluster: [dx, dy, anchor]
const LABEL: Record<string, [number, number, "start" | "middle" | "end"]> = {
  ramgarh: [-9, 4, "end"],
  mohangarh: [8, -9, "start"],
  gadisar: [-9, -8, "end"],
  akal: [-9, 6, "end"],
  chandan: [0, 20, "middle"],
  pokaran: [9, 6, "start"],
};

const COLOR: Record<Kind, string> = { dune: "#b7791f", water: "#2b6cb0", rann: "#7c3aed", time: "#15803d", other: "var(--ink)" };
const LEGEND: [Kind, string][] = [
  ["dune", "Dunes"],
  ["water", "Lathi series / water"],
  ["rann", "Ranns & salt lakes"],
  ["time", "Fossil / ice-age sites"],
  ["other", "Other"],
];

const P = (lon: number, lat: number) => project(RAJ_FRAME, lon, lat);
const [X0, Y0] = P(69.3, 30.3);
const [X1, Y1] = P(76.2, 24.4);

type Mode = "explore" | "quiz";
const QUIZ = PLACES.filter((p) => p.id !== "cazri");

/** Where the desert's exam places are: dunes, the Lathi series, Ranns, fossils, oases, ranges. */
export default function DesertPlaces({ props }: DiagramProps) {
  const [mode, setMode] = useState<Mode>("explore");
  const phone = usePhone();
  const [sel, setSel] = useState<string | null>(props?.show === "lathi" ? "mohangarh" : ((props?.show as string) ?? null));
  const [ask, setAsk] = useState(() => QUIZ[Math.floor(Math.random() * QUIZ.length)]!);
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const place = PLACES.find((p) => p.id === sel);
  const [la, lb] = [P(71.92, 26.92), P(71.23, 27.28)];

  const tap = (p: Place) => {
    if (mode === "explore") return setSel((s) => (s === p.id ? null : p.id));
    if (got) return;
    setGot(p.id);
    setScore((s) => ({ right: s.right + (p.id === ask.id ? 1 : 0), total: s.total + 1 }));
  };

  /** the one name shown on a phone map */
  const shown = PLACES.find((p) => p.id === (mode === "quiz" ? got && ask.id : sel));

  return (
    <DiagramFrame
      title="Desert places on the map"
      controls={
        <Seg<Mode>
          label="Mode"
          value={mode}
          onChange={(m) => {
            setMode(m);
            setGot(null);
            setSel(null);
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
            <strong>Tap: {ask.note.replace(/^[^-]*- /, "")}</strong>
            {got && (
              <>
                <span className={`chip ${got === ask.id ? "good" : "bad"}`}>{got === ask.id ? `Right - ${ask.name}` : `No - it is ${ask.name}`}</span>
                <button
                  type="button"
                  className="btn small primary"
                  onClick={() => {
                    setAsk((a) => QUIZ.filter((q) => q.id !== a.id)[Math.floor(Math.random() * (QUIZ.length - 1))]!);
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
        ) : place ? (
          <span>
            <strong>{place.name}</strong> - {place.note}
          </span>
        ) : (
          <span className="muted">Thick blue line = Lathi series (Pokaran - Mohangarh, ~60 km). Tap a dot.</span>
        )
      }
    >
      <svg viewBox={`${X0 - 10} ${Y0 - 10} ${X1 - X0 + 20} ${Y1 - Y0 + 20}`} role="img" aria-label="Map of desert places in western Rajasthan">
        {RAJ_DISTRICTS.map((d) => (
          <path key={d.name} d={d.d} fill="var(--thar)" fillOpacity={0.45} stroke="var(--surface)" strokeWidth={1}>
            <title>{d.name}</title>
          </path>
        ))}
        <line x1={la[0]} y1={la[1]} x2={lb[0]} y2={lb[1]} stroke="#2b6cb0" strokeWidth={6} strokeLinecap="round" opacity={0.75} />
        {PLACES.map((p) => {
          const [x, y] = P(p.lon, p.lat);
          const on = sel === p.id || (mode === "quiz" && got !== null && (p.id === ask.id || p.id === got));
          const wrong = mode === "quiz" && got === p.id && got !== ask.id;
          return (
            <g key={p.id} className="hot" transform={`translate(${x},${y})`} onClick={() => tap(p)}>
              <circle r={13} fill="transparent" />
              <circle r={(on ? 8 : 6) + (phone ? 2 : 0)} fill={wrong ? "var(--bad)" : COLOR[p.kind]} stroke="var(--surface)" strokeWidth={2} />
              {!phone && (mode === "explore" || (got && (p.id === ask.id || p.id === got))) && (
                <text
                  x={(LABEL[p.id] ?? [9])[0]}
                  y={(LABEL[p.id] ?? [9, 4])[1]}
                  textAnchor={(LABEL[p.id] ?? [9, 4, "start"])[2]}
                  className="svg-label"
                  style={{ fontSize: 11 }}
                >
                  {p.name}
                </text>
              )}
            </g>
          );
        })}
        {phone && shown && <PhoneLabel x={P(shown.lon, shown.lat)[0]} y={P(shown.lon, shown.lat)[1] - 6} text={shown.name} left={X0 - 6} right={X1 + 6} />}
      </svg>
      {phone && mode === "explore" && (
        <PickChips items={PLACES.map((p) => [p.id, p.name] as [string, string])} value={sel} onPick={setSel} colors={PLACES.map((p) => COLOR[p.kind])} />
      )}
      <div className="row" style={{ marginTop: 6, gap: 12 }}>
        {LEGEND.map(([k, t]) => (
          <span key={k} className="faint" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <span style={{ width: 10, height: 10, borderRadius: 5, background: COLOR[k], display: "inline-block" }} />
            {t}
          </span>
        ))}
      </div>
    </DiagramFrame>
  );
}

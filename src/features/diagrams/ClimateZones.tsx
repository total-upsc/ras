import { useState } from "react";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { DiagramFrame, PickChips, Seg, usePhone, type DiagramProps } from "./Frame";

type System = "general" | "koppen" | "trewartha" | "thornthwaite";
interface Zone {
  code: string;
  color: string;
  note: string;
  districts: string[];
}

const HADOTI_VAGAD = ["Kota", "Baran", "Jhalawar", "Banswara", "Dungarpur"];
const EAST = [
  ...["Alwar", "Bharatpur", "Karauli", "Dhaulpur", "Ajmer", "Bhilwara", "Bundi", "Dausa"],
  ...["Rajsamand", "Sirohi", "Udaipur", "Jaipur", "Tonk", "Sawai Madhopur", "Chittaurgarh"],
];
const LUNI_SHEKHAWATI = ["Pali", "Jalor", "Nagaur", "Sikar", "Jhunjhunun"];
const RED = "#c2553d";
const SAND = "#d9a441";
const OLIVE = "#8a9a4b";
const GREEN = "#4f9a63";
const BLUE = "#3f7fae";

// Old district borders. SPLIT districts are half in one zone (west) and half in another (east).
const SYSTEMS: Record<System, { label: string; basis: string; zones: Zone[]; split: Record<string, [number, number]> }> = {
  general: {
    label: "General",
    basis: "Basis: rainfall.",
    zones: [
      { code: "Arid", color: RED, note: "0-20 cm. Jaisalmer, west Barmer, west Bikaner, Phalodi.", districts: ["Jaisalmer"] },
      {
        code: "Semi-arid",
        color: SAND,
        note: "20-40 cm. Ganganagar, Hanumangarh, Churu, Shekhawati, Nagaur, Jodhpur, Jalore, Pali.",
        districts: ["Ganganagar", "Hanumangarh", "Churu", ...LUNI_SHEKHAWATI],
      },
      { code: "Sub-humid", color: OLIVE, note: "40-60 cm. The Aravalli belt.", districts: ["Jaipur", "Ajmer", "Tonk", "Dausa", "Alwar"] },
      {
        code: "Humid",
        color: GREEN,
        note: "60-80 cm. The eastern plain and the Udaipur side.",
        districts: ["Bharatpur", "Dhaulpur", "Karauli", "Sawai Madhopur", "Bundi", "Bhilwara", "Chittaurgarh", "Udaipur", "Rajsamand", "Sirohi"],
      },
      { code: "Very humid", color: BLUE, note: "80-120 cm. Hadoti and Vagad (and Mt Abu).", districts: HADOTI_VAGAD },
    ],
    split: { Barmer: [0, 1], Bikaner: [0, 1], Jodhpur: [0, 1] },
  },
  koppen: {
    label: "Köppen",
    basis: "Basis: vegetation.",
    zones: [
      {
        code: "BWhw",
        color: RED,
        note: "Hot desert: Jaisalmer, Bikaner, Sri Ganganagar, west Barmer, Phalodi.",
        districts: ["Jaisalmer", "Bikaner", "Ganganagar"],
      },
      {
        code: "BShw",
        color: SAND,
        note: "Steppe, the LARGEST area: Luni basin, Nagaur, Shekhawati, Churu, Hanumangarh.",
        districts: [...LUNI_SHEKHAWATI, "Churu", "Hanumangarh"],
      },
      { code: "Cwg", color: GREEN, note: "Mild dry winter, MOST districts: everything east of the Aravalli except the south-east.", districts: EAST },
      { code: "Aw", color: BLUE, note: "Savanna: Vagad + Hadoti.", districts: HADOTI_VAGAD },
    ],
    split: { Barmer: [0, 1], Jodhpur: [0, 1] },
  },
  trewartha: {
    label: "Trewartha",
    basis: "Basis: rainfall.",
    zones: [
      { code: "BWh", color: RED, note: "Far west: hot desert, 0-20 cm.", districts: ["Jaisalmer", "Bikaner", "Ganganagar"] },
      { code: "BSh", color: SAND, note: "West of the Aravalli: steppe, 20-40 cm.", districts: [...LUNI_SHEKHAWATI, "Churu", "Hanumangarh"] },
      { code: "Caw", color: GREEN, note: "East of the Aravalli: 40-80 cm. a = warmest month above 22 °C.", districts: EAST },
      { code: "Aw", color: BLUE, note: "Vagad + Hadoti: 80-120 cm.", districts: HADOTI_VAGAD },
    ],
    split: { Barmer: [0, 1], Jodhpur: [0, 1] },
  },
  thornthwaite: {
    label: "Thornthwaite",
    basis: "Basis: evaporation.",
    zones: [
      { code: "EA'd", color: RED, note: "West: Jaisalmer, Barmer, Phalodi. Dry in ALL seasons.", districts: ["Jaisalmer", "Barmer"] },
      {
        code: "DB'w",
        color: "#a77fc0",
        note: "North: cold winters, so B'. Bikaner, Churu, Sri Ganganagar, Hanumangarh.",
        districts: ["Bikaner", "Churu", "Ganganagar", "Hanumangarh"],
      },
      { code: "DA'w", color: SAND, note: "The LARGEST: Aravalli, eastern plain, Shekhawati, Nagaur, Jalore, Pali.", districts: [...EAST, ...LUNI_SHEKHAWATI] },
      { code: "CA'w", color: BLUE, note: "Vagad + Hadoti: sub-humid.", districts: HADOTI_VAGAD },
    ],
    split: { Jodhpur: [0, 2] },
  },
};

const MODERN: Record<string, string> = {
  Ganganagar: "Sri Ganganagar",
  Jhunjhunun: "Jhunjhunu",
  Jalor: "Jalore",
  Dhaulpur: "Dholpur",
  Chittaurgarh: "Chittorgarh",
};
const nameOf = (d: string) => MODERN[d] ?? d;
const zoneOf = (s: System, d: string) => SYSTEMS[s].zones.findIndex((z) => z.districts.includes(d));
const askable = (s: System, not?: string) => {
  const all = SYSTEMS[s].zones.flatMap((z) => z.districts).filter((d) => d !== not);
  return all[Math.floor(Math.random() * all.length)]!;
};

/** One map, four ways of dividing the climate. Explore, then name the zone of a lit-up district. */
export default function ClimateZones({ props }: DiagramProps) {
  const start = (props?.system as System) ?? "koppen";
  const phone = usePhone();
  const [system, setSystem] = useState<System>(start);
  const [quiz, setQuiz] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const [ask, setAsk] = useState(() => askable(start));
  const [got, setGot] = useState<number | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const { zones, split, basis } = SYSTEMS[system];
  const right = zoneOf(system, ask);
  const chosen = zones.find((z) => z.code === sel);

  const reset = (s: System, q: boolean) => {
    setSystem(s);
    setQuiz(q);
    setSel(null);
    setGot(null);
    setAsk(askable(s));
    setScore({ right: 0, total: 0 });
  };

  return (
    <DiagramFrame
      title="Climate zones"
      controls={
        <Seg<"explore" | "quiz">
          label="Mode"
          value={quiz ? "quiz" : "explore"}
          onChange={(m) => reset(system, m === "quiz")}
          options={[
            ["explore", "Explore"],
            ["quiz", "Quiz"],
          ]}
        />
      }
      info={
        quiz ? (
          <div className="stack" style={{ gap: 8 }}>
            <div className="row">
              <strong>Which zone is {nameOf(ask)} in?</strong>
              <span className="spacer" />
              <span className="chip">
                {score.right}/{score.total}
              </span>
            </div>
            <div className="row" style={{ gap: 6 }}>
              {zones.map((z, i) => (
                <button
                  key={z.code}
                  type="button"
                  className={`btn small${got !== null && i === right ? " primary" : ""}`}
                  disabled={got !== null && i !== right}
                  onClick={() => {
                    if (got !== null) return;
                    setGot(i);
                    setScore((c) => ({ right: c.right + (i === right ? 1 : 0), total: c.total + 1 }));
                  }}
                >
                  {z.code}
                </button>
              ))}
            </div>
            {got !== null && (
              <div className="row">
                <span className={`chip ${got === right ? "good" : "bad"}`}>{got === right ? "Right" : `No, it is ${zones[right]!.code}`}</span>
                <button
                  type="button"
                  className="btn small primary"
                  onClick={() => {
                    setAsk(askable(system, ask));
                    setGot(null);
                  }}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        ) : chosen ? (
          <span>
            <strong>{chosen.code}</strong> - {chosen.note}
          </span>
        ) : (
          <span className="muted">{basis} Drawn on old district borders, so edges are approximate. Tap a zone.</span>
        )
      }
    >
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg<System>
          label="System"
          value={system}
          onChange={(s) => reset(s, quiz)}
          options={(Object.keys(SYSTEMS) as System[]).map((s) => [
            s,
            phone && s === "thornthwaite" ? "Thorn." : phone && s === "trewartha" ? "Trew." : SYSTEMS[s].label,
          ])}
        />
      </div>
      <svg viewBox={`0 0 ${RAJ_FRAME.width} ${RAJ_FRAME.height}`} role="img" aria-label={`Climate zones of Rajasthan: ${SYSTEMS[system].label}`}>
        <defs>
          {Object.entries(split).map(([d, [a, b]]) => (
            <linearGradient key={d} id={`cz-${system}-${d}`}>
              <stop offset="50%" stopColor={zones[a]!.color} />
              <stop offset="50%" stopColor={zones[b]!.color} />
            </linearGradient>
          ))}
        </defs>
        {RAJ_DISTRICTS.map((d) => {
          const z = zoneOf(system, d.name);
          const parts = split[d.name];
          const mine = parts ? parts.map((i) => zones[i]!.code) : z >= 0 ? [zones[z]!.code] : [];
          const hidden = quiz && got === null;
          const lit = quiz ? d.name === ask : !sel || mine.includes(sel);
          return (
            <path
              key={d.name}
              d={d.d}
              className={quiz ? undefined : "hot"}
              fill={
                hidden ? (d.name === ask ? "var(--accent)" : "var(--land)") : parts ? `url(#cz-${system}-${d.name})` : z >= 0 ? zones[z]!.color : "var(--land)"
              }
              fillOpacity={hidden || lit ? 0.92 : 0.28}
              stroke={quiz && d.name === ask ? "var(--ink)" : "var(--surface)"}
              strokeWidth={quiz && d.name === ask ? 2.5 : 1}
              onClick={() => !quiz && setSel((s) => (mine[0] && s !== mine[0] ? mine[0] : null))}
            >
              <title>{nameOf(d.name)}</title>
            </path>
          );
        })}
        {!quiz &&
          !phone &&
          RAJ_DISTRICTS.map((d) => (
            <text key={d.name} x={d.cx} y={d.cy + 3} textAnchor="middle" className="svg-label" pointerEvents="none" style={{ fontSize: 9, strokeWidth: 2 }}>
              {nameOf(d.name)}
            </text>
          ))}
        {quiz && (
          <text
            x={RAJ_DISTRICTS.find((d) => d.name === ask)?.cx}
            y={(RAJ_DISTRICTS.find((d) => d.name === ask)?.cy ?? 0) + 4}
            textAnchor="middle"
            className="svg-label"
            style={{ fontSize: phone ? 22 : 14, strokeWidth: 4 }}
          >
            {nameOf(ask)}
          </text>
        )}
      </svg>
      {!quiz && <PickChips items={zones.map((z) => [z.code, z.code])} colors={zones.map((z) => z.color)} value={sel} onPick={setSel} />}
    </DiagramFrame>
  );
}

import { useState } from "react";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { project } from "@/content/geo/types";
import { DiagramFrame, PhoneLabel, PickChips, Seg, usePhone, type DiagramProps } from "./Frame";

type Layer = "peaks" | "plateaus" | "nals" | "rivers";
type Side = "l" | "r" | "t" | "b";

interface Spot {
  id: string;
  name: string;
  lon: number;
  lat: number;
  /** quiz clue - never contains the name */
  clue: string;
  note: string;
  side: Side;
}

// Positions are approximate.
const spot = (id: string, name: string, lon: number, lat: number, side: Side, clue: string, note: string): Spot => ({ id, name, lon, lat, side, clue, note });

const LAYERS: Record<Layer, Spot[]> = {
  peaks: [
    spot("guru", "Guru Shikhar 1,722", 72.78, 24.65, "r", "Highest peak of Rajasthan", "Sirohi. Ser 1,597, Dilwara 1,442 and Achalgarh 1,380 stand beside it."),
    spot("jarga", "Jarga 1,431", 73.5, 24.92, "r", "Highest peak of the Mewar Aravalli", "Udaipur, on the Bhorat plateau."),
    spot("kumbhalgarh", "Kumbhalgarh 1,224", 73.58, 25.15, "r", "1,224 m, fort in Rajsamand", "Rajsamand; one end of the Bhorat plateau."),
    spot("todgarh", "Todgarh 934", 73.97, 25.7, "l", "Highest peak of the central Aravalli", "Beawar, in the Merwara hills."),
    spot("taragarh", "Taragarh 873", 74.62, 26.4, "l", "873 m, Ajmer", "Ajmer; second in the central Aravalli. The Nag hills (795 m) are here too."),
    spot("raghunathgarh", "Raghunathgarh 1,055", 75.35, 27.65, "l", "Highest peak of the northern Aravalli", "Sikar."),
  ],
  plateaus: [
    spot("uriya", "Uriya 1,360", 72.8, 24.72, "t", "Highest plateau of Rajasthan", "Sirohi, just below Guru Shikhar."),
    spot("abu", "Abu ~1,200", 72.72, 24.52, "b", "A batholith in Sirohi", "Granite dome laid bare by erosion."),
    spot("bhorat", "Bhorat 1,225", 73.55, 25.0, "r", "Between Kumbhalgarh and Gogunda", "Second highest; Jarga stands on it."),
    spot("bhomat", "Bhomat", 73.5, 24.05, "l", "Bhil land of Udaipur-Dungarpur", "Hills + plateau, Udaipur-Dungarpur."),
    spot("lasadiya", "Lasadiya", 74.25, 24.2, "r", "Cut-up plateau east of Jaisamand lake", "Salumbar-Pratapgarh badland plateau."),
    spot("mesa", "Mesa", 74.64, 24.88, "l", "The Chittorgarh fort hill", "Chittorgarh."),
    spot("uparmal", "Uparmal", 75.35, 25.05, "r", "Bijolia to Bhainsrorgarh", "Lava upland, Bhilwara-Chittorgarh; counted with Hadoti."),
    spot("kankwari", "Kankwari, Kranska", 76.35, 27.3, "l", "Inside Sariska, Alwar", "Alwar, Sariska tiger reserve."),
  ],
  nals: [
    spot("barr", "Barr", 74.15, 26.08, "l", "Joins Marwar and Merwara", "Beawar, central Aravalli."),
    spot("khamli", "Khamli ghat", 73.95, 25.62, "r", "A ghat of north Rajsamand", "Rajsamand; Goram ghat is close by."),
    spot("pagalya", "Pagalya", 73.72, 25.42, "r", "Joins Mewar and Marwar", "Rajsamand ↔ Pali."),
    spot("desuri", "Desuri", 73.55, 25.27, "l", "Pali to Charbhuja temple", "Pali."),
    spot("hathiguda", "Hathiguda", 73.52, 25.05, "l", "Rajsamand - Gogunda - Sirohi side", "Rajsamand, near Kumbhalgarh."),
    spot("phulwari", "Phulwari", 73.2, 24.4, "l", "Sei, Mansi and Wakal rivers flow through", "Kotra hills, Udaipur."),
    spot("dhebar", "Dhebar", 74.0, 24.25, "r", "Jaisamand lake is here", "Salumbar (old Udaipur); Gomti river."),
  ],
  rivers: [
    spot("banas", "Khamnor → Banas", 73.68, 25.03, "r", "Source of the BANAS", "Rajsamand."),
    spot("khari", "Bijral → Khari", 73.9, 25.3, "r", "Source of the KHARI", "Rajsamand."),
    spot("kothari", "Diver → Kothari", 73.85, 25.52, "l", "Source of the KOTHARI", "Rajsamand."),
    spot("ayad", "Gogunda → Ayad", 73.53, 24.77, "l", "Source of the AYAD (Berach)", "Udaipur."),
    spot("som", "Beechhamera → Som", 73.6, 24.2, "r", "Source of the SOM", "Udaipur."),
    spot("luni", "Nag → Luni", 74.65, 26.45, "l", "Source of the LUNI", "Ajmer; snake-shaped hills."),
    spot("kantli", "Khandela → Kantli", 75.45, 27.62, "l", "Source of the KANTLI", "Sikar; inland drainage, uranium at Rohil."),
    spot("sabi", "Sewar → Sabi", 75.88, 27.58, "t", "Source of the SABI", "Jaipur."),
    spot("mentha", "Manoharpur → Mentha", 75.9, 27.28, "l", "Source of the MENTHA", "Jaipur."),
    spot("banganga", "Bairath → Banganga", 76.15, 27.42, "r", "Source of the BANGANGA", "Kotputli-Behror."),
    spot("ruparel", "Udaynath → Ruparel", 76.45, 27.62, "r", "Source of the RUPAREL", "Alwar."),
  ],
};

// crest of the range with its half-width: wide in the south, narrow in the north
const CREST: [number, number, number][] = [
  [73.04, 24.03, 17],
  [73.4, 24.6, 17],
  [73.75, 25.2, 13],
  [74.25, 25.9, 9],
  [74.7, 26.5, 7],
  [75.3, 27.1, 6],
  [75.8, 27.8, 5],
  [76.6, 28.3, 3],
  [77.2, 28.62, 2],
];
const P = (lon: number, lat: number) => project(RAJ_FRAME, lon, lat);
const [X0, Y0] = P(72.0, 28.85);
const [X1, Y1] = P(77.75, 23.45);

const LABEL: Record<Side, [number, number, "start" | "middle" | "end"]> = {
  l: [-6, 2.4, "end"],
  r: [6, 2.4, "start"],
  t: [0, -6, "middle"],
  b: [0, 11, "middle"],
};
const pick = (list: Spot[], not?: string) => {
  const pool = list.filter((s) => s.id !== not);
  return pool[Math.floor(Math.random() * pool.length)]!;
};

/** One Aravalli map with four layers: peaks, plateaus, passes, river sources. Explore, then quiz. */
export default function AravalliMap({ props }: DiagramProps) {
  const [layer, setLayer] = useState<Layer>((props?.layer as Layer) ?? "peaks");
  const [quiz, setQuiz] = useState(false);
  const [sel, setSel] = useState<string | null>((props?.show as string) ?? null);
  const [ask, setAsk] = useState<Spot>(() => pick(LAYERS[layer]));
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const phone = usePhone();
  const spots = LAYERS[layer];
  const chosen = spots.find((s) => s.id === sel);

  const reset = (l: Layer, q: boolean) => {
    setLayer(l);
    setQuiz(q);
    setSel(null);
    setGot(null);
    setAsk(pick(LAYERS[l]));
    setScore({ right: 0, total: 0 });
  };
  const tap = (s: Spot) => {
    if (!quiz) return setSel((x) => (x === s.id ? null : s.id));
    if (got) return;
    setGot(s.id);
    setScore((c) => ({ right: c.right + (s.id === ask.id ? 1 : 0), total: c.total + 1 }));
  };

  return (
    <DiagramFrame
      title="Aravalli map"
      controls={
        <Seg<"explore" | "quiz">
          label="Mode"
          value={quiz ? "quiz" : "explore"}
          onChange={(m) => reset(layer, m === "quiz")}
          options={[
            ["explore", "Explore"],
            ["quiz", "Quiz"],
          ]}
        />
      }
      info={
        quiz ? (
          <div className="row">
            <strong>Tap: {ask.clue}</strong>
            {got && (
              <>
                <span className={`chip ${got === ask.id ? "good" : "bad"}`}>{got === ask.id ? "Right" : `No, it is ${ask.name}`}</span>
                <button
                  type="button"
                  className="btn small primary"
                  onClick={() => {
                    setAsk(pick(spots, ask.id));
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
        ) : chosen ? (
          <span>
            <strong>{chosen.name}</strong> - {chosen.clue}. {chosen.note}
          </span>
        ) : (
          <span className="muted">Brown band = the Aravalli, wide in the south, narrow in the north. Spots are approximate. Tap a dot.</span>
        )
      }
    >
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg<Layer>
          label="Layer"
          value={layer}
          onChange={(l) => reset(l, quiz)}
          options={[
            ["peaks", "Peaks"],
            ["plateaus", "Plateaus"],
            ["nals", "Passes"],
            ["rivers", "River sources"],
          ]}
        />
      </div>
      <svg viewBox={`${X0} ${Y0} ${X1 - X0} ${Y1 - Y0}`} role="img" aria-label={`Aravalli map: ${layer}`}>
        {RAJ_DISTRICTS.map((d) => (
          <path key={d.name} d={d.d} fill="var(--land)" stroke="var(--surface)" strokeWidth={0.7}>
            <title>{d.name}</title>
          </path>
        ))}
        {CREST.slice(1).map(([lon, lat, w], i) => {
          const a = P(CREST[i]![0], CREST[i]![1]);
          const b = P(lon, lat);
          return <line key={lon} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="var(--aravalli)" strokeWidth={w * 2} strokeLinecap="round" />;
        })}
        {(
          [
            [phone ? 72.1 : 73.04, phone ? 23.6 : 23.78, phone ? "START: Khedbrahma" : "START: Khedbrahma (Gujarat)", phone ? "start" : "middle"],
            [phone ? 76.2 : 77.1, 28.65, phone ? "END: Raisina hills" : "END: Raisina hills (Delhi)", "end"],
          ] as const
        ).map(([lon, lat, t, a]) => {
          const [x, y] = P(lon, lat);
          return (
            <text key={t} x={x} y={y} textAnchor={a} className="svg-label" style={{ fontSize: phone ? 12 : 7, strokeWidth: phone ? 3 : 1.6 }}>
              {t}
            </text>
          );
        })}
        {spots.map((s) => {
          const [x, y] = P(s.lon, s.lat);
          const on = quiz ? got !== null && (s.id === ask.id || s.id === got) : sel === s.id;
          const bad = quiz && got === s.id && got !== ask.id;
          const [dx, dy, anchor] = LABEL[s.side];
          return (
            <g key={s.id} className="hot" transform={`translate(${x},${y})`} onClick={() => tap(s)}>
              <circle r={phone ? 11 : 8} fill="transparent" />
              <circle
                r={(on ? 4.6 : 3.4) * (phone ? 1.6 : 1)}
                fill={bad ? "var(--bad)" : on ? "var(--accent)" : "var(--ink)"}
                stroke="var(--surface)"
                strokeWidth={1}
              />
              {!phone && (!quiz || on) && (
                <text x={dx} y={dy} textAnchor={anchor} className="svg-label" style={{ fontSize: 7.2, strokeWidth: 1.8 }}>
                  {s.name}
                </text>
              )}
            </g>
          );
        })}
        {phone &&
          spots
            .filter((s) => (quiz ? got !== null && s.id === ask.id : s.id === sel))
            .map((s) => {
              const [x, y] = P(s.lon, s.lat);
              return <PhoneLabel key={s.id} x={x} y={y} text={s.name} left={X0} right={X1} />;
            })}
      </svg>
      {phone && !quiz && <PickChips items={spots.map((s) => [s.id, s.name])} value={sel} onPick={setSel} />}
    </DiagramFrame>
  );
}

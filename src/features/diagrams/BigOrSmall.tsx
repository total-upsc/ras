import { useState } from "react";
import { DiagramFrame, Seg, type DiagramProps } from "./Frame";

type Row = [string, number, string];
const SETS: Record<string, { title: string; unit: string; rows: Row[] }> = {
  power: {
    title: "Power of Rajasthan, December 2025",
    unit: "MW",
    rows: [
      ["All thermal", 13770, "Still the biggest."],
      ["Solar", 9898, "In the state's own list."],
      ["Wind", 4416, "Jaisalmer leads."],
      ["Water", 1869, "Chambal, Mahi, Bhakra."],
      ["Nuclear", 807, "Our share only."],
      ["State gas", 601, "Ramgarh and Dholpur."],
      ["Biomass", 196, "Mustard husk."],
    ],
  },
  stations: {
    title: "Size of the big stations",
    unit: "MW",
    rows: [
      ["Suratgarh", 2820, "Sri Ganganagar."],
      ["Chhabra", 2320, "Baran."],
      ["Kawai", 1320, "Baran, Adani."],
      ["Kota", 1240, "Oldest."],
      ["Kalisindh", 1200, "Jhalawar."],
      ["Kapurdi-Jalipa", 1080, "Barmer, lignite."],
      ["Dholpur gas", 330, "Gas."],
      ["Giral", 250, "Lignite."],
    ],
  },
  parks: {
    title: "Solar parks",
    unit: "MW",
    rows: [
      ["Pugal", 2450, "Being built."],
      ["Bhadla", 2245, "Largest running."],
      ["Fatehgarh", 1500, "Jaisalmer."],
      ["Nokh", 925, "Jaisalmer."],
      ["Phalodi-Pokaran", 750, "450 MW runs."],
    ],
  },
  visits: {
    title: "Indian visits, 2025",
    unit: "lakh",
    rows: [
      ["Khatu Shyam", 258, "Sikar."],
      ["Poonchhri", 147, "Deeg."],
      ["Pushkar", 132, "Ajmer."],
      ["Sanwaliya Seth", 119, "Chittorgarh."],
      ["Ajmer Dargah", 85, "Ajmer."],
      ["Ramdevra", 72, "Jaisalmer."],
      ["Jaisalmer Fort", 42, "Top fort."],
      ["Hawa Mahal", 18, "Jaipur."],
      ["Mehrangarh", 11, "Jodhpur."],
    ],
  },
  foreign: {
    title: "Foreign visits, 2025",
    unit: "lakh",
    rows: [
      ["Jaipur", 5.6, "First."],
      ["Udaipur", 4.71, "Second."],
      ["Jodhpur", 1.89, "Third."],
      ["Jaisalmer", 1.54, "Fourth."],
      ["Dausa", 0.84, "Abhaneri stepwell."],
    ],
  },
};
const two = (rows: Row[], not?: string): [Row, Row] => {
  for (;;) {
    const a = rows[Math.floor(Math.random() * rows.length)]!;
    const b = rows[Math.floor(Math.random() * rows.length)]!;
    if (a[1] !== b[1] && `${a[0]}${b[0]}` !== not) return [a, b];
  }
};

/** Bars to read, then two names: tap the bigger one. */
export default function BigOrSmall({ props }: DiagramProps) {
  const { title, unit, rows } = SETS[(props?.set as string) ?? "power"]!;
  const [play, setPlay] = useState(false);
  const [pair, setPair] = useState(() => two(rows));
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const top = Math.max(...rows.map((r) => r[1]));
  const big = pair[0][1] > pair[1][1] ? pair[0] : pair[1];
  const say = (v: number) => `${v.toLocaleString("en-IN")} ${unit}`;
  return (
    <DiagramFrame
      title={title}
      controls={
        <div className="row">
          <Seg
            label="Mode"
            value={play ? "play" : "read"}
            onChange={(v) => {
              setPlay(v === "play");
              setGot(null);
            }}
            options={[
              ["read", "Read"],
              ["play", "Play"],
            ]}
          />
          {play && (
            <span className="chip">
              {score[0]}/{score[1]}
            </span>
          )}
        </div>
      }
      info={
        !play ? (
          <span className="muted">Learn the order, then press Play.</span>
        ) : got ? (
          <div className="row">
            <span className={`chip ${got === big[0] ? "good" : "bad"}`}>{got === big[0] ? "Right" : "No"}</span>
            <span>
              {pair[0][0]} {say(pair[0][1])}, {pair[1][0]} {say(pair[1][1])}.
            </span>
            <button
              type="button"
              className="btn small primary"
              onClick={() => {
                setPair(two(rows, `${pair[0][0]}${pair[1][0]}`));
                setGot(null);
              }}
            >
              Next
            </button>
          </div>
        ) : (
          <strong>Which is bigger?</strong>
        )
      }
    >
      {play ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {pair.map((r) => (
            <button
              key={r[0]}
              type="button"
              className={`check-opt${got && r === big ? " right" : got === r[0] ? " wrong" : ""}`}
              style={{ minHeight: 76 }}
              onClick={() => {
                if (got) return;
                setGot(r[0]);
                setScore(([a, b]) => [a + Number(r === big), b + 1]);
              }}
            >
              {r[0]}
            </button>
          ))}
        </div>
      ) : (
        <div className="stack" style={{ gap: 8 }}>
          {rows.map((r) => (
            <div key={r[0]}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <span>
                  <strong>{r[0]}</strong> <span className="muted">{r[2]}</span>
                </span>
                <span style={{ whiteSpace: "nowrap" }}>{say(r[1])}</span>
              </div>
              <div style={{ height: 8, borderRadius: 4, background: "var(--surface-2)" }}>
                <div style={{ height: 8, borderRadius: 4, width: `${Math.max(1, (r[1] / top) * 100)}%`, background: "var(--info)" }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </DiagramFrame>
  );
}

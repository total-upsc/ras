import { useState } from "react";
import { DiagramFrame, PickChips, type DiagramProps } from "./Frame";
import { shuffle } from "./SortGame";

// production, 2022-23: first, second, third
const TOP = {
  Wheat: ["Hanumangarh", "Sri Ganganagar", "Chittorgarh"],
  Bajra: ["Barmer", "Alwar", "Jaipur"],
  Maize: ["Bhilwara", "Chittorgarh", "Udaipur"],
  Rice: ["Bundi", "Hanumangarh", "Kota"],
  Cotton: ["Sri Ganganagar", "Hanumangarh", "Jodhpur"],
  Sugarcane: ["Sri Ganganagar", "Chittorgarh", "Bundi"],
  Barley: ["Sri Ganganagar", "Jaipur", "Sikar"],
} as const;
type Crop = keyof typeof TOP;
const CROPS = Object.keys(TOP) as Crop[];
const ALL = [...new Set<string>(CROPS.flatMap((c) => [...TOP[c]]))];
const deal = (c: Crop) => shuffle([...TOP[c], ...shuffle(ALL.filter((d) => !(TOP[c] as readonly string[]).includes(d))).slice(0, 3)]);

/** Six districts: tap the first, second and third in production. */
export default function CropPodium(_: DiagramProps) {
  const [crop, setCrop] = useState<Crop>("Wheat");
  const [cards, setCards] = useState(() => deal("Wheat"));
  const [done, setDone] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const [clean, setClean] = useState(true);
  const [won, setWon] = useState<Crop[]>([]);
  const top: readonly string[] = TOP[crop];
  const start = (c: Crop) => {
    setCrop(c);
    setCards(deal(c));
    setDone(0);
    setWrong(null);
    setClean(true);
  };
  return (
    <DiagramFrame
      title="Top three districts"
      controls={
        <span className="chip">
          {won.length} of {CROPS.length} crops
        </span>
      }
      info={
        done === 3 ? (
          <div className="row">
            <span className={`chip ${clean ? "good" : "bad"}`}>{clean ? "All right" : "Try once more"}</span>
            <button type="button" className="btn small primary" onClick={() => start(CROPS[(CROPS.indexOf(crop) + 1) % CROPS.length]!)}>
              Next crop
            </button>
          </div>
        ) : wrong ? (
          <span>
            <span className="chip bad">No</span> {wrong} {top.includes(wrong) ? "comes lower." : `is not in the top three for ${crop.toLowerCase()}.`}
          </span>
        ) : (
          <span>
            Who is <strong>number {done + 1}</strong> in {crop.toLowerCase()}?
          </span>
        )
      }
    >
      <PickChips items={CROPS.map((c) => [c, c])} value={crop} onPick={(c) => c && start(c)} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", alignItems: "end", gap: 6, margin: "14px 0" }}>
        {[1, 0, 2].map((i) => (
          <div key={i} style={{ textAlign: "center", minWidth: 0 }}>
            <div style={{ minHeight: 40, fontWeight: 700, fontSize: 14, display: "grid", alignItems: "end" }}>{done > i ? top[i] : "?"}</div>
            <div
              style={{
                height: [92, 66, 46][i],
                marginTop: 4,
                borderRadius: "8px 8px 0 0",
                background: done > i ? ["#d9a63a", "#9aa4ad", "#b9785a"][i] : "var(--surface-2)",
                display: "grid",
                placeItems: "center",
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              {i + 1}
            </div>
          </div>
        ))}
      </div>
      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {cards.map((d) => {
          const placed = top.indexOf(d) >= 0 && top.indexOf(d) < done;
          return (
            <button
              key={d}
              type="button"
              className={`check-opt${placed ? " right" : wrong === d ? " wrong" : ""}`}
              onClick={() => {
                if (done === 3 || placed) return;
                if (d !== top[done]) {
                  setWrong(d);
                  setClean(false);
                  return;
                }
                setWrong(null);
                setDone(done + 1);
                if (done === 2 && clean && !won.includes(crop)) setWon([...won, crop]);
              }}
            >
              {d}
            </button>
          );
        })}
      </div>
    </DiagramFrame>
  );
}

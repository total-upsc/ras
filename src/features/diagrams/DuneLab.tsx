import { useState } from "react";
import { DiagramFrame, Seg, type DiagramProps } from "./Frame";
import { Shape, type DuneId } from "./DuneTypes";

type Wind = "one" | "strong" | "turns" | "all";
type Ground = "little" | "much" | "bush" | "hill";
const NAMES: Partial<Record<DuneId, [string, string]>> = {
  barkhan: ["Barkhan", "Little sand, wind from one side. Horns point DOWN-wind. The most MOVING dune."],
  transverse: ["Transverse", "Much sand, wind from one side. Ridges stand ACROSS the wind. The most STABLE."],
  parabolic: ["Parabolic", "Bushes hold the two arms, so the horns point UP-wind. The most COMMON."],
  linear: ["Linear", "A strong wind draws long ridges ALONG its own way."],
  seif: ["Seif", "The wind changes, so one arm of a barkhan grows long."],
  star: ["Star", "Wind from many sides pulls the sand into 3 or more arms."],
  barrier: ["Barrier", "A hill stops the wind and the sand drops there, as at PUSHKAR."],
};
const ORDER = Object.keys(NAMES) as DuneId[];
const build = (w: Wind, g: Ground): DuneId | null => {
  if (g === "hill") return "barrier";
  if (g === "bush") return w === "one" ? "parabolic" : null;
  if (w === "one") return g === "little" ? "barkhan" : "transverse";
  if (w === "strong") return "linear";
  if (w === "turns") return g === "little" ? "seif" : null;
  return g === "much" ? "star" : null;
};
// which way the wind arrows point, in degrees
const ARROWS: Record<Wind, number[]> = { one: [0], strong: [0, 0, 0], turns: [0, 40], all: [0, 90, 180, 270] };

/** Choose the wind and the ground, and see which dune the desert builds. */
export default function DuneLab(_: DiagramProps) {
  const [wind, setWind] = useState<Wind>("one");
  const [ground, setGround] = useState<Ground>("little");
  const [goal, setGoal] = useState(0);
  const [made, setMade] = useState<DuneId[]>([]);
  const got = build(wind, ground);
  const want = ORDER[(goal + 2) % ORDER.length]!;
  const hit = got === want;
  const set = (w: Wind, g: Ground) => {
    setWind(w);
    setGround(g);
    const d = build(w, g);
    if (d === want && !made.includes(d)) setMade([...made, d]);
  };
  return (
    <DiagramFrame
      title="Build a dune"
      controls={
        <span className="chip">
          Made {made.length} of {ORDER.length}
        </span>
      }
      info={
        <div className="row">
          <span>
            {got ? (
              <>
                <strong>{NAMES[got]![0]}.</strong> {NAMES[got]![1]}
              </>
            ) : (
              "No clear dune from this. Change the wind or the ground."
            )}
          </span>
          {hit && (
            <button type="button" className="btn small primary" onClick={() => setGoal(goal + 1)}>
              Next dune
            </button>
          )}
        </div>
      }
    >
      <p style={{ margin: "4px 0 8px" }}>
        Make a <strong>{NAMES[want]![0].toUpperCase()}</strong> dune {hit && <span className="chip good">Made</span>}
      </p>
      <svg viewBox="0 0 170 84" role="img" aria-label="The dune you built" style={{ borderRadius: 12, background: "var(--surface-2)" }}>
        {ARROWS[wind].map((deg, i) => (
          <g
            key={i}
            transform={
              wind === "all" ? `translate(85,42) rotate(${deg}) translate(-70,0)` : `translate(14,${wind === "strong" ? 20 + i * 22 : 42}) rotate(${deg})`
            }
          >
            <path
              d={wind === "all" && deg % 180 ? "M32,0 H42 M38,-4 L43,0 L38,4" : "M0,0 H16 M11,-4 L17,0 L11,4"}
              fill="none"
              stroke="var(--info)"
              strokeWidth={wind === "strong" ? 3.4 : 2.2}
              strokeLinecap="round"
            />
          </g>
        ))}
        <g transform="translate(20,2)">
          {got ? (
            <Shape id={got} />
          ) : (
            [30, 52, 74, 96].map((x, i) => <ellipse key={x} cx={x} cy={34 + (i % 2) * 14} rx={9} ry={4} fill="#e3b765" opacity={0.6} />)
          )}
        </g>
      </svg>
      <div className="stack" style={{ gap: 8, marginTop: 10 }}>
        <div className="row" style={{ gap: 8 }}>
          <strong>Wind</strong>
          <Seg<Wind>
            label="Wind"
            value={wind}
            onChange={(w) => set(w, ground)}
            options={[
              ["one", "One side"],
              ["strong", "Strong"],
              ["turns", "Turns"],
              ["all", "All sides"],
            ]}
          />
        </div>
        <div className="row" style={{ gap: 8 }}>
          <strong>Ground</strong>
          <Seg<Ground>
            label="Ground"
            value={ground}
            onChange={(g) => set(wind, g)}
            options={[
              ["little", "Little sand"],
              ["much", "Much sand"],
              ["bush", "Bushes"],
              ["hill", "Hill"],
            ]}
          />
        </div>
      </div>
    </DiagramFrame>
  );
}

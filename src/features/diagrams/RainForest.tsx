import { useState } from "react";
import { DiagramFrame, PickChips, usePhone, type DiagramProps } from "./Frame";

const TYPES = [
  {
    name: "Thorny",
    at: 15,
    upto: 30,
    where: "Jaisalmer, Barmer",
    trees: "khejri, ker, phog",
    why: "Little water, so few trees, tiny leaves and deep roots.",
    color: "#a89a4a",
  },
  { name: "Dhok", at: 45, upto: 55, where: "Middle Aravalli", trees: "dhok, khejri, ber", why: "Short trees with open space between them.", color: "#a3b04a" },
  {
    name: "Dry deciduous",
    at: 65,
    upto: 78,
    where: "Mewar and the east",
    trees: "palash, khair, bamboo",
    why: "Trees drop their leaves in the dry season to save water.",
    color: "#7fa844",
  },
  {
    name: "Teak",
    at: 95,
    upto: 130,
    where: "Vagad and Hadoti",
    trees: "teak, mahua, tendu",
    why: "Enough rain for tall trees with big leaves.",
    color: "#4a9348",
  },
  {
    name: "Evergreen",
    at: 155,
    upto: 999,
    where: "Mount Abu only",
    trees: "jamun, bamboo, mango",
    why: "Wet all year, so the leaves never fall together.",
    color: "#1f6b45",
  },
] as const;
const GROUND = 250;
const SPOTS = [300, 120, 480, 210, 390, 50, 550, 165, 435, 255, 345, 85, 515, 20, 580];

/** Rain slider: more rain gives taller and thicker forest. */
export default function RainForest(_: DiagramProps) {
  const [rain, setRain] = useState(15);
  const phone = usePhone();
  const type = TYPES.find((t) => rain < t.upto)!;
  const count = Math.max(2, Math.min(SPOTS.length, Math.round(rain / 9)));
  const tall = 34 + rain * 0.95;
  const drops = Math.round(rain / 5);
  return (
    <DiagramFrame
      title="Rain makes the forest"
      info={
        <span>
          <strong>
            {type.name} forest, {type.where}.
          </strong>{" "}
          {type.why} Trees: {type.trees}.
        </span>
      }
    >
      <svg viewBox="0 0 600 300" role="img" aria-label={`${type.name} forest at ${rain} cm of rain`}>
        <rect width="600" height="300" rx="12" fill="var(--sea)" opacity={0.25 + rain / 300} />
        {Array.from({ length: drops }, (_x, i) => {
          const x = 130 + ((i * 97) % 460);
          const y = 14 + ((i * 53) % 90);
          return <line key={i} x1={x} y1={y} x2={x - 4} y2={y + 13} stroke="#3f97d6" strokeWidth={2.5} strokeLinecap="round" />;
        })}
        <rect y={GROUND} width="600" height={300 - GROUND} fill={rain < 30 ? "var(--thar)" : "#8a6a45"} />
        {SPOTS.slice(0, count).map((x, i) => {
          const h = tall * (0.82 + ((i * 7) % 5) * 0.05);
          const w = type.name === "Thorny" ? h * 0.42 : h * 0.3;
          return (
            <g key={x}>
              <line x1={x} y1={GROUND} x2={x} y2={GROUND - h * 0.6} stroke="#7a5534" strokeWidth={3 + h * 0.03} strokeLinecap="round" />
              <ellipse
                cx={x}
                cy={GROUND - h * 0.72}
                rx={w}
                ry={type.name === "Thorny" ? h * 0.18 : h * 0.34}
                fill={type.color}
                stroke="var(--surface)"
                strokeWidth={1}
              />
              {rain < 30 && <path d={`M${x},${GROUND} V${GROUND + 44}`} stroke="#7a5534" strokeWidth={3} strokeDasharray="6 3" />}
            </g>
          );
        })}
        <text x="16" y="34" className="svg-label" style={{ fontSize: phone ? 25 : 18, strokeWidth: 4 }}>
          {rain} cm
        </text>
      </svg>
      <input
        type="range"
        min={5}
        max={160}
        step={5}
        value={rain}
        onChange={(e) => setRain(Number(e.target.value))}
        aria-label="Rain in a year, cm"
        style={{ width: "100%", marginTop: 10 }}
      />
      <PickChips
        items={TYPES.map((t) => [t.name, t.name])}
        colors={TYPES.map((t) => t.color)}
        value={type.name}
        onPick={(v) => v && setRain(TYPES.find((t) => t.name === v)!.at)}
      />
    </DiagramFrame>
  );
}

import { useMemo, useState } from "react";
import { DiagramFrame, type DiagramProps } from "./Frame";

const W = 600;
const H = 300;
// tree tops seen from above: a loose grid, moved a little so it looks natural
const TOPS = Array.from({ length: 50 }, (_x, i) => {
  const c = i % 10;
  const r = Math.floor(i / 10);
  return [30 + c * 60 + (((i * 37) % 21) - 10), 30 + r * 60 + (((i * 53) % 21) - 10)] as const;
});
/** share of the ground hidden by crowns, measured on a fine net of points */
const cover = (radius: number) => {
  let hit = 0;
  let all = 0;
  for (let x = 5; x < W; x += 10)
    for (let y = 5; y < H; y += 10) {
      all++;
      if (TOPS.some(([a, b]) => (a - x) ** 2 + (b - y) ** 2 < radius * radius)) hit++;
    }
  return Math.round((hit / all) * 100);
};
const CLASSES = [
  { upto: 10, name: "Scrub", text: "Below 10%. Not counted as forest cover.", color: "#c9a25a" },
  { upto: 40, name: "Open forest", text: "10 to 40%. 3.53% of the state, most in Udaipur.", color: "#8fbf5a" },
  { upto: 70, name: "Moderately dense forest", text: "40 to 70%. 1.24% of the state, most in Udaipur.", color: "#4a9348" },
  { upto: 101, name: "Very dense forest", text: "70% and more. Only 0.07% of the state, most in ALWAR.", color: "#1f6b45" },
];

/** Look down on a forest and grow the crowns: the class changes at 10, 40 and 70%. */
export default function CanopyLab(_: DiagramProps) {
  const [radius, setRadius] = useState(9);
  const share = useMemo(() => cover(radius), [radius]);
  const kind = CLASSES.find((c) => share < c.upto)!;
  return (
    <DiagramFrame
      title="Look down from the sky"
      info={
        <span>
          <strong>
            {share}% hidden: {kind.name}.
          </strong>{" "}
          {kind.text}
        </span>
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Tree crowns cover ${share}% of the ground`} style={{ borderRadius: 12 }}>
        <rect width={W} height={H} fill="var(--thar)" />
        {TOPS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={radius} fill={kind.color} stroke="var(--surface)" strokeWidth={1} strokeOpacity={0.5} />
        ))}
      </svg>
      <input
        type="range"
        min={6}
        max={38}
        value={radius}
        onChange={(e) => setRadius(Number(e.target.value))}
        aria-label="Size of the tree crowns"
        style={{ width: "100%", marginTop: 10 }}
      />
      <div style={{ position: "relative", height: 40, marginTop: 6 }} aria-hidden>
        <div style={{ display: "flex", height: 12, borderRadius: 6, overflow: "hidden" }}>
          {CLASSES.map((c, i) => (
            <span key={c.name} style={{ width: `${Math.min(c.upto, 100) - (CLASSES[i - 1]?.upto ?? 0)}%`, background: c.color }} />
          ))}
        </div>
        <span style={{ position: "absolute", left: `${share}%`, top: -4, width: 4, height: 20, marginLeft: -2, borderRadius: 2, background: "var(--ink)" }} />
        {[10, 40, 70].map((v) => (
          <span key={v} className="faint" style={{ position: "absolute", left: `${v}%`, top: 18, transform: "translateX(-50%)", fontSize: 13 }}>
            {v}%
          </span>
        ))}
      </div>
    </DiagramFrame>
  );
}

import { useState } from "react";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { project } from "@/content/geo/types";
import { DiagramFrame, PhoneLabel, Seg, usePhone, type DiagramProps } from "./Frame";
import { shuffle } from "./SortGame";

// [today's district, side it touches, name on the old map or a place for a new district]
type Stop = [string, string, string | [number, number]];
const WALKS: Record<string, { label: string; stops: Stop[] }> = {
  east: {
    label: "North-east",
    stops: [
      ["Sri Ganganagar", "Pakistan and Punjab", "Ganganagar"],
      ["Hanumangarh", "Punjab and Haryana", "Hanumangarh"],
      ["Churu", "Haryana", "Churu"],
      ["Jhunjhunu", "Haryana", "Jhunjhunun"],
      ["Sikar", "Haryana", "Sikar"],
      ["Kotputli-Behror", "Haryana, new district", [76.2, 27.72]],
      ["Khairthal-Tijara", "Haryana, new district", [76.72, 27.95]],
      ["Alwar", "Haryana", "Alwar"],
      ["Deeg", "Haryana and UP, new district", [77.25, 27.5]],
      ["Bharatpur", "UP", "Bharatpur"],
      ["Dholpur", "UP and MP", "Dhaulpur"],
    ],
  },
  south: {
    label: "South-east",
    stops: [
      ["Dholpur", "UP and MP", "Dhaulpur"],
      ["Karauli", "MP", "Karauli"],
      ["Sawai Madhopur", "MP", "Sawai Madhopur"],
      ["Kota", "MP, and again after Jhalawar", "Kota"],
      ["Baran", "MP", "Baran"],
      ["Jhalawar", "MP, the longest state border", "Jhalawar"],
      ["Chittorgarh", "MP, and again after Bhilwara", "Chittaurgarh"],
      ["Bhilwara", "MP, about 16 km", "Bhilwara"],
      ["Pratapgarh", "MP", [74.75, 24.03]],
      ["Banswara", "MP and Gujarat", "Banswara"],
    ],
  },
  west: {
    label: "South and west",
    stops: [
      ["Banswara", "MP and Gujarat", "Banswara"],
      ["Dungarpur", "Gujarat", "Dungarpur"],
      ["Udaipur", "Gujarat", "Udaipur"],
      ["Sirohi", "Gujarat", "Sirohi"],
      ["Jalore", "Gujarat", "Jalor"],
      ["Barmer", "Gujarat, 14 km, then Pakistan", "Barmer"],
      ["Jaisalmer", "Pakistan, 464 km", "Jaisalmer"],
      ["Phalodi", "Pakistan, the shortest part", [72.05, 27.55]],
      ["Bikaner", "Pakistan", "Bikaner"],
      ["Sri Ganganagar", "Pakistan and Punjab", "Ganganagar"],
    ],
  },
};
const spot = (s: Stop): [number, number] => {
  if (typeof s[2] !== "string") return project(RAJ_FRAME, s[2][0], s[2][1]) as [number, number];
  const d = RAJ_DISTRICTS.find((x) => x.name === s[2])!;
  return [d.cx, d.cy];
};
// the next stop and two that come later or came before
const choices = (stops: Stop[], at: number) => {
  const next = stops[at + 1];
  if (!next) return [];
  const near = stops.filter((_s, i) => i > at + 1 && i < at + 5);
  const back = stops.filter((_s, i) => i < at).reverse();
  return shuffle([next, ...shuffle(near).slice(0, 2), ...back].slice(0, 3)).map((s) => s[0]);
};

/** Walk along the border: at each district choose the next one. */
export default function BorderWalk({ props }: DiagramProps) {
  const phone = usePhone();
  const [walk, setWalk] = useState((props?.walk as string) ?? "east");
  const { stops } = WALKS[walk]!;
  const [at, setAt] = useState(0);
  const [opts, setOpts] = useState(() => choices(stops, 0));
  const [wrong, setWrong] = useState<string | null>(null);
  const [miss, setMiss] = useState(0);
  const start = (w: string) => {
    setWalk(w);
    setAt(0);
    setOpts(choices(WALKS[w]!.stops, 0));
    setWrong(null);
    setMiss(0);
  };
  const here = stops[at]!;
  const seen = stops.slice(0, at + 1);
  const pts = seen.map(spot);
  const [x, y] = pts[at]!;
  const over = at === stops.length - 1;
  const keys = Object.keys(WALKS);
  return (
    <DiagramFrame
      title="Walk the border"
      controls={<Seg label="Part" value={walk} onChange={start} options={Object.entries(WALKS).map(([k, v]) => [k, v.label])} />}
      info={
        <div className="row">
          {wrong && <span className="chip bad">Not {wrong} yet</span>}
          <span>
            <strong>{here[0]}</strong>: touches {here[1]}.
          </span>
          {over && (
            <>
              <span className={`chip ${miss ? "" : "good"}`}>{miss ? `Done, ${miss} wrong` : "Perfect walk"}</span>
              <button type="button" className="btn small primary" onClick={() => start(keys[(keys.indexOf(walk) + 1) % keys.length]!)}>
                Next part
              </button>
            </>
          )}
        </div>
      }
    >
      <svg viewBox={`-10 -20 ${RAJ_FRAME.width + 20} ${RAJ_FRAME.height + 30}`} role="img" aria-label="Border districts you have walked through">
        {RAJ_DISTRICTS.map((d) => (
          <path
            key={d.name}
            d={d.d}
            fill={seen.some((s) => s[2] === d.name) ? "var(--accent)" : "var(--surface-2)"}
            fillOpacity={here[2] === d.name ? 0.95 : 0.45}
            stroke="var(--ink-3)"
            strokeWidth={0.8}
          />
        ))}
        <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="var(--ink)" strokeWidth={3} strokeDasharray="7 6" />
        {pts.map(([px, py], i) => (
          <circle
            key={i}
            cx={px}
            cy={py}
            r={i === at ? (phone ? 13 : 9) : phone ? 7 : 5}
            fill={i === at ? "var(--ink)" : "var(--surface)"}
            stroke="var(--ink)"
            strokeWidth={2}
          />
        ))}
        <PhoneLabel x={x} y={y - 10} text={here[0]} left={0} right={RAJ_FRAME.width} />
      </svg>
      {!over && (
        <>
          <div style={{ margin: "8px 0" }}>
            <strong>Which district comes next?</strong>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 8 }}>
            {opts.map((o) => (
              <button
                key={o}
                type="button"
                className={`check-opt${wrong === o ? " wrong" : ""}`}
                onClick={() => {
                  if (o !== stops[at + 1]![0]) {
                    setWrong(o);
                    setMiss(miss + 1);
                    return;
                  }
                  setWrong(null);
                  setAt(at + 1);
                  setOpts(choices(stops, at + 1));
                }}
              >
                {o}
              </button>
            ))}
          </div>
        </>
      )}
    </DiagramFrame>
  );
}

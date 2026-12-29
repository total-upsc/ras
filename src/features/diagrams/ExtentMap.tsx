import { useState } from "react";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { project } from "@/content/geo/types";
import { Compass, DiagramFrame, Seg, type DiagramProps, usePhone } from "./Frame";

interface EndPoint {
  id: "n" | "s" | "w" | "e";
  dir: string;
  name: string;
  where: string;
  value: string;
  lon: number;
  lat: number;
}

// Positions are approximate (village level); the values are the book values.
const POINTS: EndPoint[] = [
  { id: "n", dir: "North", name: "Konna", where: "Sri Ganganagar", value: "30°12' N", lon: 73.88, lat: 30.18 },
  { id: "s", dir: "South", name: "Borkunda", where: "Kushalgarh tehsil, Banswara", value: "23°3' N", lon: 74.45, lat: 23.06 },
  { id: "w", dir: "West", name: "Katra", where: "Sam tehsil, Jaisalmer", value: "69°30' E", lon: 69.52, lat: 27.05 },
  { id: "e", dir: "East", name: "Silana", where: "Rajakhera tehsil, Dholpur", value: "78°17' E", lon: 78.26, lat: 26.75 },
];
const MIDDLE = { lon: 74.15, lat: 26.85 };
const TROPIC = 23.5;

type Mode = "explore" | "quiz";
const P = (lon: number, lat: number) => project(RAJ_FRAME, lon, lat);

/** Rajasthan with its lat/long grid, the 4 end points, the Tropic and the middle point. */
export default function ExtentMap({ props }: DiagramProps) {
  const [mode, setMode] = useState<Mode>("explore");
  const phone = usePhone();
  const [sel, setSel] = useState<EndPoint | "middle" | "tropic" | null>(props?.show === "middle" ? "middle" : props?.show === "tropic" ? "tropic" : null);
  const [ask, setAsk] = useState(() => POINTS[Math.floor(Math.random() * 4)]!);
  const [result, setResult] = useState<null | boolean>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  const tap = (p: EndPoint) => {
    if (mode === "explore") return setSel(p);
    if (result !== null) return;
    const ok = p.id === ask.id;
    setResult(ok);
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
  };
  const next = () => {
    setAsk((a) => POINTS.filter((p) => p.id !== a.id)[Math.floor(Math.random() * 3)]!);
    setResult(null);
  };

  const [, ty] = P(70, TROPIC);
  const [mx, my] = P(MIDDLE.lon, MIDDLE.lat);
  const [nx, ny] = P(POINTS[0]!.lon, POINTS[0]!.lat);
  const [sx, sy] = P(POINTS[1]!.lon, POINTS[1]!.lat);
  const [wx] = P(POINTS[2]!.lon, POINTS[2]!.lat);
  const [ex] = P(POINTS[3]!.lon, POINTS[3]!.lat);

  const info =
    mode === "quiz" ? (
      <div className="row">
        <strong>
          Tap the {ask.dir.toUpperCase()} end point ({ask.name}).
        </strong>
        {result !== null && (
          <>
            <span className={`chip ${result ? "good" : "bad"}`}>{result ? "Right" : `No - ${ask.name} is the ${ask.dir.toLowerCase()} one`}</span>
            <span className="muted">
              {ask.name}: {ask.where}, {ask.value}
            </span>
            <button type="button" className="btn small primary" onClick={next}>
              Next
            </button>
          </>
        )}
        <span className="spacer" />
        <span className="chip">
          {score.right}/{score.total}
        </span>
      </div>
    ) : sel === "middle" ? (
      <span>
        <strong>Middle point: Gagrana, Nagaur</strong> (satellite, latest). Older books: Lampolai, also Nagaur → “Nagaur = heart of Rajasthan”. Position on the
        map is approximate.
      </span>
    ) : sel === "tropic" ? (
      <span>
        <strong>Tropic of Cancer, 23°30' N</strong> - touches the southern tip of Dungarpur and runs through Banswara (Kushalgarh). Length in Rajasthan ~26 km
        (book). Nearest city: Banswara.
      </span>
    ) : sel ? (
      <span>
        <strong>
          {sel.dir}: {sel.name}
        </strong>{" "}
        - {sel.where} · <strong>{sel.value}</strong>
      </span>
    ) : (
      <span className="muted">KO-BO-KA-SI: tap the 4 end points, the Tropic or the middle point. N-S 826 km, E-W 869 km - wider than tall.</span>
    );

  return (
    <DiagramFrame
      title="Where Rajasthan is: extent and end points"
      controls={
        <Seg<Mode>
          label="Mode"
          value={mode}
          onChange={(m) => {
            setMode(m);
            setResult(null);
            setSel(null);
          }}
          options={[
            ["explore", "Explore"],
            ["quiz", "Quiz"],
          ]}
        />
      }
      info={info}
    >
      <svg
        viewBox={phone ? `-42 -46 ${RAJ_FRAME.width + 94} ${RAJ_FRAME.height + 80}` : `-40 -34 ${RAJ_FRAME.width + 80} ${RAJ_FRAME.height + 58}`}
        role="img"
        aria-label="Rajasthan with latitude and longitude extent"
      >
        {(phone ? [24, 26, 28, 30] : [24, 25, 26, 27, 28, 29, 30]).map((lat) => {
          const [, y] = P(70, lat);
          return (
            <g key={lat}>
              <line x1={0} x2={RAJ_FRAME.width} y1={y} y2={y} stroke="var(--line)" strokeDasharray="2 4" />
              <text x={phone ? -2 : -6} y={y + (phone ? 8 : 4)} textAnchor="end" className="svg-small" style={{ fontSize: phone ? 22 : undefined }}>
                {lat}°
              </text>
            </g>
          );
        })}
        {(phone ? [70, 78] : [70, 72, 74, 76, 78]).map((lon) => {
          const [x] = P(lon, 25);
          return (
            <g key={lon}>
              <line y1={0} y2={RAJ_FRAME.height} x1={x} x2={x} stroke="var(--line)" strokeDasharray="2 4" />
              <text x={x} y={RAJ_FRAME.height + (phone ? 26 : 16)} textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 22 : undefined }}>
                {lon}°E
              </text>
            </g>
          );
        })}
        {RAJ_DISTRICTS.map((d) => (
          <path key={d.name} d={d.d} fill="var(--land)" stroke="var(--surface)" strokeWidth={1}>
            <title>{d.name}</title>
          </path>
        ))}
        {/* extent rulers */}
        <g stroke="var(--accent)" strokeWidth={1.5} opacity={0.8}>
          <line x1={RAJ_FRAME.width + 18} x2={RAJ_FRAME.width + 18} y1={ny} y2={sy} />
          <line x1={wx} x2={ex} y1={-14} y2={-14} />
          <line x1={nx} x2={RAJ_FRAME.width + 18} y1={ny} y2={ny} strokeDasharray="3 3" />
          <line x1={sx} x2={RAJ_FRAME.width + 18} y1={sy} y2={sy} strokeDasharray="3 3" />
        </g>
        <text
          x={RAJ_FRAME.width + (phone ? 36 : 24)}
          y={(ny + sy) / 2}
          className="svg-label"
          style={{ writingMode: "vertical-rl", fontSize: phone ? 23 : undefined }}
        >
          826 km · 7°9'
        </text>
        <text x={wx + 4} y={phone ? -21 : -18} className="svg-label" style={{ fontSize: phone ? 23 : undefined }}>
          869 km · 8°47'
        </text>
        {/* Tropic of Cancer */}
        <g className="hot" onClick={() => mode === "explore" && setSel("tropic")}>
          <line x1={0} x2={RAJ_FRAME.width} y1={ty} y2={ty} stroke="var(--bad)" strokeWidth={sel === "tropic" ? 4 : 2.5} />
          <line x1={0} x2={RAJ_FRAME.width} y1={ty} y2={ty} stroke="transparent" strokeWidth={16} />
          <text x={8} y={ty - 6} className="svg-label" style={{ fill: "var(--bad)", fontSize: phone ? 23 : undefined }}>
            Tropic of Cancer 23°30' N
          </text>
        </g>
        {/* middle point */}
        <g className="hot" onClick={() => mode === "explore" && setSel("middle")} transform={`translate(${mx},${my})`}>
          <circle r={sel === "middle" ? 9 : 7} fill="var(--info)" stroke="var(--surface)" strokeWidth={2} />
          {mode === "explore" && (
            <text
              x={phone ? 0 : 11}
              y={phone ? -15 : 4}
              textAnchor={phone ? "middle" : "start"}
              className="svg-label"
              style={{ fontSize: phone ? 23 : undefined }}
            >
              Gagrana (middle)
            </text>
          )}
        </g>
        {POINTS.map((p) => {
          const [x, y] = P(p.lon, p.lat);
          const on = (sel as EndPoint | null)?.id === p.id || (mode === "quiz" && result !== null && p.id === ask.id);
          const anchor = p.id === "e" ? "end" : p.id === "w" ? "start" : "middle";
          const dx = p.id === "e" ? -12 : p.id === "w" ? 12 : 0;
          const dy = p.id === "n" ? (phone ? 34 : -12) : p.id === "s" ? (phone ? 28 : 22) : phone ? 10 : 4;
          return (
            <g key={p.id} className="hot" transform={`translate(${x},${y})`} onClick={() => tap(p)}>
              <circle r={16} fill="transparent" />
              <circle r={on ? 9 : 7} fill={on ? "var(--accent)" : "var(--ink)"} stroke="var(--surface)" strokeWidth={2} />
              {mode === "explore" && (
                <text x={dx} y={dy} textAnchor={anchor} className="svg-label" style={{ fontSize: phone ? 23 : undefined }}>
                  {p.name} {p.value}
                </text>
              )}
            </g>
          );
        })}
        <Compass x={RAJ_FRAME.width - 20} y={30} />
      </svg>
    </DiagramFrame>
  );
}

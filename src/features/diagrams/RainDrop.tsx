import { useRef, useState } from "react";
import { ARAVALLI_LINE } from "@/content/geo/rajasthan";
import { FINAL, INTO, RIVER_LINES, SYSTEMS, type Pt } from "@/content/geo/rivers";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { DiagramFrame, usePhone, type DiagramProps } from "./Frame";
import { Land, nearest, P, riverPoints, toLine, upTo, useGlide } from "./riverDraw";

const RIVERS = Object.keys(RIVER_LINES).filter((n) => n !== "Yamuna");
const [X0, Y0] = P([69.2, 30.5]);
const [X1, Y1] = P([79.4, 22.2]);

interface Trip {
  from: Pt;
  path: Pt[];
  names: string[];
}
/** Follow the water: nearest river, then every bigger river it joins. Far from any river it sinks in the sand. */
function follow(p: Pt): Trip {
  const near = RIVERS.map((n) => ({ n, ...nearest(riverPoints(n), p) })).sort((a, b) => a.d - b.d)[0]!;
  if (near.d > 0.42 * RAJ_FRAME.scale) return { from: p, path: [p, p], names: [] };
  const path: Pt[] = [p, ...near.rest];
  const names = [near.n];
  for (let next = INTO[near.n]; next; next = INTO[next]) {
    path.push(...nearest(riverPoints(next), path[path.length - 1]!).rest);
    names.push(next);
  }
  return { from: p, path, names };
}
const TRY: [string, Pt][] = [
  ["Pali", [73.33, 25.79]],
  ["Udaipur", [73.72, 24.62]],
  ["Jaisalmer", [70.9, 27.4]],
  ["Jaipur", [75.95, 26.75]],
  ["Banswara", [74.45, 23.6]],
  ["Hanumangarh", [74.4, 29.5]],
];

/** Tap the map: a drop of rain falls and runs to its end, across or along the water divide. */
export default function RainDrop(_: DiagramProps) {
  const phone = usePhone();
  const svg = useRef<SVGSVGElement>(null);
  const [trip, setTrip] = useState<Trip | null>(null);
  const [n, setN] = useState(0);
  const t = useGlide(n, 2600);
  const drop = (p: Pt) => {
    setTrip(follow(p));
    setN((k) => k + 1);
  };
  const part = trip ? Math.max(0, Math.min(1, t - (n - 1))) : 0;
  const line = trip ? upTo(trip.path, part) : [];
  const head = line[line.length - 1];
  const sys = trip?.names.length ? RIVER_LINES[trip.names[0]!]!.system : "IN";
  const over = part > 0.98;
  return (
    <DiagramFrame
      title="Where does the rain go?"
      hint="Tap anywhere on Rajasthan"
      info={
        !trip ? (
          <span className="muted">Try one place on each side of the dotted Aravalli line.</span>
        ) : !trip.names.length ? (
          <span>
            <strong>Sinks in the sand.</strong> No river is near, so this is INLAND drainage (60% of the state).
          </span>
        ) : (
          <span>
            <strong>{trip.names.join(" → ")}</strong> → {FINAL[trip.names[trip.names.length - 1]!]}.{" "}
            {over && (
              <span className="chip" style={{ background: SYSTEMS[sys].color, color: "#fff" }}>
                {SYSTEMS[sys].name} system
              </span>
            )}
          </span>
        )
      }
    >
      <svg
        ref={svg}
        viewBox={`${X0} ${Y0} ${X1 - X0} ${Y1 - Y0}`}
        role="img"
        aria-label="Tap to drop rain on the map"
        style={{ maxHeight: 500, borderRadius: 10, background: "var(--sea)" }}
      >
        <Land />
        <g pointerEvents="none">
          {RIVERS.map((r) => (
            <polyline
              key={r}
              points={toLine(riverPoints(r))}
              fill="none"
              stroke={SYSTEMS[RIVER_LINES[r]!.system].color}
              strokeWidth={INTO[r] ? 1.8 : 3.2}
              opacity={0.55}
            />
          ))}
          <polyline points={toLine(ARAVALLI_LINE.map(P))} fill="none" stroke="var(--aravalli)" strokeWidth={10} strokeDasharray="1 14" strokeLinecap="round" />
          {(
            [
              [74.0, 27.45, "Aravalli = water divide"],
              [71.4, 28.4, "INLAND"],
            ] as const
          ).map(([lon, lat, text]) => (
            <text
              key={text}
              x={P([lon, lat])[0]}
              y={P([lon, lat])[1]}
              textAnchor="middle"
              className="svg-label"
              style={{ fontSize: phone ? 23 : 14, strokeWidth: 5 }}
            >
              {text}
            </text>
          ))}
        </g>
        <g
          fill="transparent"
          style={{ cursor: "pointer" }}
          onClick={(e) => {
            const m = svg.current?.getScreenCTM();
            if (!m) return;
            const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
            drop([p.x, p.y]);
          }}
        >
          {RAJ_DISTRICTS.map((d) => (
            <path key={d.name} d={d.d} />
          ))}
        </g>
        {trip && head && (
          <g pointerEvents="none">
            <polyline points={toLine(line)} fill="none" stroke="var(--accent)" strokeWidth={phone ? 9 : 7} strokeLinejoin="round" strokeLinecap="round" />
            <circle
              cx={trip.from[0]}
              cy={trip.from[1]}
              r={trip.names.length ? 6 : 6 + 22 * part}
              fill="var(--accent)"
              opacity={trip.names.length ? 1 : 1 - part * 0.7}
            />
            {trip.names.length > 0 && (
              <path
                transform={`translate(${head[0]},${head[1]}) scale(${phone ? 1.6 : 1.2})`}
                d="M0,-20 C8,-8 10,-4 10,1 A10,10 0 0 1 -10,1 C-10,-4 -8,-8 0,-20Z"
                fill="#4aa3df"
                stroke="var(--surface)"
                strokeWidth={2}
              />
            )}
          </g>
        )}
      </svg>
      <div className="row" style={{ gap: 6, marginTop: 8 }}>
        {TRY.map(([name, at]) => (
          <button key={name} type="button" className="chip" onClick={() => drop(P(at))}>
            {name}
          </button>
        ))}
      </div>
    </DiagramFrame>
  );
}

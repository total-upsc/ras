import { useState } from "react";
import { DiagramFrame, lerp, usePhone, type DiagramProps } from "./Frame";

const NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LENGTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function dateOf(day: number): string {
  let d = day;
  let m = 0;
  while (d > LENGTHS[m]!) d -= LENGTHS[m++]!;
  return `${d} ${NAMES[m]}`;
}
const MARKS: [number, string, string][] = [
  [80, "21 Mar", "Sun over the EQUATOR. Day = night. From now it seems to move north."],
  [172, "21 Jun", "Sun over the TROPIC OF CANCER (Banswara). Longest day. The land is very hot and pressure is falling to its July low."],
  [266, "23 Sep", "Sun over the EQUATOR again. The monsoon is going back."],
  [356, "22 Dec", "Sun over the TROPIC OF CAPRICORN. Shortest day here. Cold land, high pressure."],
];

/** Drag the date: the overhead sun moves, temperature and air pressure follow in opposite ways. */
export default function SunPath(_: DiagramProps) {
  const phone = usePhone();
  const [day, setDay] = useState(80);
  const lat = 23.5 * Math.sin(((day - 80) / 365) * 2 * Math.PI);
  // land and air lag behind the sun: warmest about mid-June, lowest pressure early July
  const heat = 0.5 + 0.5 * Math.cos(((day - 170) / 365) * 2 * Math.PI);
  const mb = Math.round(1008 + 10.5 * Math.cos(((day - 10) / 365) * 2 * Math.PI));
  const y = (l: number) => 130 - l * 3.4;
  const mark = MARKS.find(([d]) => Math.abs(d - day) <= 4);
  const f = { fontSize: phone ? 22 : 12, strokeWidth: 3 };
  return (
    <DiagramFrame
      title="The sun's apparent path"
      hint="Drag the date"
      info={
        <span>
          <strong>{dateOf(day)}</strong> -{" "}
          {mark
            ? mark[2]
            : heat > 0.75
              ? "Strong sun → hot land → air rises → LOW pressure → winds blow IN."
              : heat < 0.25
                ? "Weak, slanting sun → cold land → HIGH pressure → dry winds blow OUT."
                : lat > 0
                  ? "The overhead sun is in the northern half."
                  : "The overhead sun is in the southern half."}
        </span>
      }
    >
      <svg viewBox="0 0 600 260" role="img" aria-label={`Overhead sun on ${dateOf(day)}`}>
        <rect width={400} height={260} rx={8} fill="var(--surface-2)" />
        <rect y={y(30.2)} width={400} height={y(23.05) - y(30.2)} fill="var(--thar)" opacity={0.75} />
        {(
          [
            [23.5, "Tropic of Cancer"],
            [0, "Equator"],
            [-23.5, "Tropic of Capricorn"],
          ] as const
        ).map(([l, t]) => (
          <g key={t}>
            <line x1={0} x2={400} y1={y(l)} y2={y(l)} stroke="var(--ink-3)" strokeDasharray={l ? "7 6" : undefined} />
            <text x={392} y={y(l) + (phone ? 23 : 15)} textAnchor="end" className="svg-label" style={f}>
              {t}
            </text>
          </g>
        ))}
        <text x={392} y={y(25.6)} textAnchor="end" className="svg-label" style={f}>
          RAJASTHAN
        </text>
        <polyline
          points={Array.from({ length: 74 }, (_v, i) => `${lerp(14, 230, (i * 5) / 365)},${y(23.5 * Math.sin(((i * 5 - 80) / 365) * 2 * Math.PI))}`).join(" ")}
          fill="none"
          stroke="#f0b429"
          strokeWidth={2}
          opacity={0.6}
        />
        <circle cx={lerp(14, 230, day / 365)} cy={y(lat)} r={16} fill="#f0b429" stroke="var(--surface)" strokeWidth={2} />
        {(
          [
            [455, heat, "var(--lava)", "HEAT", heat > 0.75 ? "very hot" : heat < 0.25 ? "cold" : "medium"],
            [545, (mb - 990) / 32, "var(--info)", "PRESSURE", `~${mb} mb`],
          ] as const
        ).map(([x, v, c, t, sub]) => (
          <g key={t}>
            <rect x={x - 20} y={34} width={40} height={172} rx={8} fill="var(--surface-2)" />
            <rect x={x - 20} y={206 - 172 * v} width={40} height={172 * v} rx={8} fill={c} />
            <text x={x} y={24} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 18 : 12 }}>
              {t}
            </text>
            <text x={x} y={228} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 19 : 12 }}>
              {sub}
            </text>
          </g>
        ))}
      </svg>
      <input type="range" min={1} max={365} value={day} onChange={(e) => setDay(Number(e.target.value))} aria-label="Day of the year" />
      <div className="row" style={{ gap: 6 }}>
        {MARKS.map(([d, t]) => (
          <button key={t} type="button" className="chip" aria-pressed={day === d} onClick={() => setDay(d)}>
            {t}
          </button>
        ))}
      </div>
    </DiagramFrame>
  );
}

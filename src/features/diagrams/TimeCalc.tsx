import { useState } from "react";
import { DiagramFrame, type DiagramProps, usePhone } from "./Frame";

const IST = 82.5;
const PLACES = [
  { id: "guhar", name: "Guhar Moti (Gujarat, India's west end)", lon: 68 + 7 / 60 },
  { id: "katra", name: "Katra, Jaisalmer (Raj west end)", lon: 69.5 },
  { id: "jaipur", name: "Jaipur", lon: 75 + 49 / 60 },
  { id: "silana", name: "Silana, Dholpur (Raj east end)", lon: 78 + 17 / 60 },
  { id: "mirzapur", name: "Mirzapur (IST meridian)", lon: IST },
  { id: "kibithu", name: "Kibithu (Arunachal, India's east end)", lon: 97 + 25 / 60 },
];

const L0 = 66;
const L1 = 99;
const W = 600;
const X = (lon: number) => 20 + ((lon - L0) / (L1 - L0)) * (W - 40);

/** "1° of longitude = 4 minutes", worked out live for any place. */
const dm = (deg: number) => {
  const total = Math.round(Math.abs(deg) * 60);
  return `${Math.floor(total / 60)}°${String(total % 60).padStart(2, "0")}'`;
};
const ms = (minutes: number) => {
  const s = Math.round(Math.abs(minutes) * 60);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h ? `${h} h ` : ""}${m} min ${s % 60 ? `${s % 60} s` : ""}`.trim();
};
const clock = (minutesFromMidnight: number) => {
  const t = Math.round(minutesFromMidnight * 60);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")}${s ? `:${String(s).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`;
};

export default function TimeCalc({ props }: DiagramProps) {
  const start = PLACES.find((p) => p.id === props?.place)?.lon ?? 69.5;
  const [lon, setLon] = useState(start);
  const phone = usePhone();
  const diffDeg = IST - lon;
  const diffMin = diffDeg * 4;
  const raj = (78 + 17 / 60 - 69.5) * 4;

  return (
    <DiagramFrame
      title="Longitude → time"
      hint="Drag or pick a place"
      info={
        <div className="stack" style={{ gap: 4 }}>
          <div>
            <strong>{dm(lon)} E</strong> is {Math.abs(diffDeg) < 0.01 ? "on the IST meridian" : `${dm(diffDeg)} ${diffDeg > 0 ? "WEST" : "EAST"} of 82°30' E`}.
          </div>
          {Math.abs(diffDeg) >= 0.01 && (
            <div>
              {dm(diffDeg)} × 4 min = <strong>{ms(diffMin)}</strong> {diffDeg > 0 ? "behind" : "ahead of"} IST → when IST is 12:00 noon, the sun time here is{" "}
              <strong>{clock(720 - diffMin)}</strong>.
            </div>
          )}
          <div className="faint">Across Rajasthan (8°47'): {ms(raj)} - the sun rises in Silana first. Across India (29°18'): about 2 h.</div>
        </div>
      }
    >
      <svg viewBox={phone ? `0 -6 ${W} 156` : `0 0 ${W} 150`} role="img" aria-label="Longitude ruler with IST meridian">
        <rect
          x={X(68 + 7 / 60)}
          y={phone ? 34 : 40}
          width={X(97 + 25 / 60) - X(68 + 7 / 60)}
          height={phone ? 30 : 22}
          rx={6}
          fill="var(--surface-2)"
          stroke="var(--line)"
        />
        <text x={X(90)} y={phone ? 56 : 55} textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 20 : undefined }}>
          {phone ? "India 68°7' - 97°25'" : "India 68°7' - 97°25' E"}
        </text>
        <rect x={X(69.5)} y={phone ? 34 : 40} width={X(78 + 17 / 60) - X(69.5)} height={phone ? 30 : 22} rx={6} fill="var(--accent)" opacity={0.75} />
        <text
          x={(X(69.5) + X(78.28)) / 2}
          y={phone ? 56 : 55}
          textAnchor="middle"
          className="svg-label"
          style={{ fill: "#fff", stroke: "none", fontSize: phone ? 21 : undefined }}
        >
          {phone ? "Raj 8°47'" : "Rajasthan 8°47'"}
        </text>
        <line x1={X(IST)} x2={X(IST)} y1={22} y2={80} stroke="var(--bad)" strokeWidth={2.5} />
        <text x={X(IST)} y={16} textAnchor="middle" className="svg-label" style={{ fill: "var(--bad)", fontSize: phone ? 21 : undefined }}>
          IST 82°30'
        </text>
        {[68, 72, 76, 80, 84, 88, 92, 96].map((l) => (
          <g key={l}>
            <line x1={X(l)} x2={X(l)} y1={66} y2={72} stroke="var(--ink-3)" />
            <text x={X(l)} y={phone ? 90 : 86} textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 20 : undefined }}>
              {l}°
            </text>
          </g>
        ))}
        <g transform={`translate(${X(lon)},0)`}>
          <line y1={30} y2={phone ? 106 : 100} stroke="var(--ink)" strokeWidth={2} />
          <circle cy={phone ? 106 : 100} r={7} fill="var(--ink)" />
        </g>
        <text x={phone ? 6 : 20} y={phone ? 140 : 130} className="svg-small" style={{ fontSize: phone ? 21 : undefined }}>
          {phone ? "← West: sun later" : "← WEST: sun rises later, clock “behind”"}
        </text>
        <text x={W - (phone ? 6 : 20)} y={phone ? 140 : 130} textAnchor="end" className="svg-small" style={{ fontSize: phone ? 21 : undefined }}>
          {phone ? "East: sun earlier →" : "EAST: sun rises earlier →"}
        </text>
      </svg>
      <input type="range" min={L0 + 1} max={L1 - 1} step={1 / 60} value={lon} onChange={(e) => setLon(Number(e.target.value))} aria-label="Longitude" />
      <div className="row" style={{ marginTop: 6 }}>
        {PLACES.map((p) => (
          <button key={p.id} type="button" className="chip" aria-pressed={Math.abs(lon - p.lon) < 0.01} onClick={() => setLon(p.lon)}>
            {p.name}
          </button>
        ))}
      </div>
    </DiagramFrame>
  );
}

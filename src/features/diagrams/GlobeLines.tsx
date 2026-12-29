import { useState } from "react";
import { DiagramFrame, type DiagramProps, usePhone } from "./Frame";

interface Line {
  lat: number;
  name: string;
  note: string;
}

const LINES: Line[] = [
  { lat: 90, name: "North Pole 90° N", note: "A point, not a line - that is why 181 latitudes give only 179 lines." },
  { lat: 66.5, name: "Arctic Circle 66½° N", note: "90° − 23½° = 66½°. North of it: 24-hour day in summer, 24-hour night in winter." },
  {
    lat: 23.5,
    name: "Tropic of Cancer 23½° N",
    note: "Northern limit of the overhead sun (21 June). Touches Dungarpur, crosses Banswara. Passes through 8 Indian states.",
  },
  { lat: 0, name: "Equator 0°", note: "Longest latitude; divides N and S hemispheres. Sun overhead on 21 March and 23 September." },
  { lat: -23.5, name: "Tropic of Capricorn 23½° S", note: "Southern limit of the overhead sun (22 December) - Rajasthan's shortest day." },
  { lat: -66.5, name: "Antarctic Circle 66½° S", note: "Southern polar circle." },
  { lat: -90, name: "South Pole 90° S", note: "A point." },
];

const ZONES = [
  { from: 66.5, to: 90, name: "Frigid (N)", note: "66½°-90°: very cold, 24-hour day / night.", color: "#cfe3f2" },
  { from: 23.5, to: 66.5, name: "Temperate (N)", note: "23½°-66½°: the sun is NEVER overhead. Most of Rajasthan is just inside it.", color: "#d9ecc9" },
  { from: -23.5, to: 23.5, name: "Torrid", note: "Between the Tropics: sun overhead at least once a year, hot all year.", color: "#f6d6b3" },
  { from: -66.5, to: -23.5, name: "Temperate (S)", note: "Sun never overhead.", color: "#d9ecc9" },
  { from: -90, to: -66.5, name: "Frigid (S)", note: "Very cold.", color: "#cfe3f2" },
];

const R = 120;
const CX = 160;
const CY = 140;
const yOf = (lat: number) => CY - R * Math.sin((lat * Math.PI) / 180);
const halfW = (lat: number) => R * Math.cos((lat * Math.PI) / 180);

/** Globe: the 5 main latitudes and the heat zones between them, with Rajasthan's band. */
export default function GlobeLines(_: DiagramProps) {
  const [sel, setSel] = useState<string>("");
  const [zones, setZones] = useState(true);
  const phone = usePhone();
  const line = LINES.find((l) => l.name === sel);
  const zone = ZONES.find((z) => z.name === sel);

  return (
    <DiagramFrame
      title="Main latitudes and heat zones"
      hint="Tap a line or zone"
      controls={
        <button type="button" className="chip" aria-pressed={zones} onClick={() => setZones((z) => !z)}>
          Heat zones
        </button>
      }
      info={
        line ? (
          <span>
            <strong>{line.name}</strong> - {line.note}
          </span>
        ) : zone ? (
          <span>
            <strong>{zone.name} zone</strong> - {zone.note}
          </span>
        ) : sel === "raj" ? (
          <span>
            <strong>Rajasthan 23°3'-30°12' N</strong> - a thin band just north of the Tropic of Cancer: sub-tropical, hot summers, cold winters.
          </span>
        ) : (
          <span className="muted">Axis tilt 23½° → Tropics at 23½°, polar circles at 66½°. Latitudes = climate lines.</span>
        )
      }
    >
      <svg viewBox={phone ? "0 -6 600 296" : "0 0 600 290"} role="img" aria-label="Globe with the main latitudes">
        <defs>
          <clipPath id="globe-clip">
            <circle cx={CX} cy={CY} r={R} />
          </clipPath>
        </defs>
        <circle cx={CX} cy={CY} r={R} fill="var(--sea)" stroke="var(--ink-3)" />
        {zones && (
          <g clipPath="url(#globe-clip)">
            {ZONES.map((z) => (
              <rect
                key={z.name}
                x={CX - R}
                y={yOf(z.to)}
                width={2 * R}
                height={yOf(z.from) - yOf(z.to)}
                fill={z.color}
                opacity={sel === z.name ? 0.95 : 0.6}
                className="hot"
                onClick={() => setSel(z.name)}
              />
            ))}
          </g>
        )}
        {/* Rajasthan band */}
        <g clipPath="url(#globe-clip)" className="hot" onClick={() => setSel("raj")}>
          <rect x={CX - 18} y={yOf(30.2)} width={36} height={yOf(23.05) - yOf(30.2)} fill="var(--accent)" opacity={sel === "raj" ? 0.95 : 0.7} />
        </g>
        {LINES.filter((l) => Math.abs(l.lat) < 90).map((l) => (
          <g key={l.name} className="hot" onClick={() => setSel(l.name)}>
            <line x1={CX - halfW(l.lat)} x2={CX + halfW(l.lat)} y1={yOf(l.lat)} y2={yOf(l.lat)} stroke="transparent" strokeWidth={12} />
            <line
              x1={CX - halfW(l.lat)}
              x2={CX + halfW(l.lat)}
              y1={yOf(l.lat)}
              y2={yOf(l.lat)}
              stroke={l.lat === 0 ? "var(--bad)" : Math.abs(l.lat) === 23.5 ? "var(--warn)" : "var(--info)"}
              strokeWidth={sel === l.name ? 3.5 : 2}
              strokeDasharray={Math.abs(l.lat) === 66.5 ? "6 4" : undefined}
            />
            <line x1={CX + halfW(l.lat)} x2={330} y1={yOf(l.lat)} y2={yOf(l.lat)} stroke="var(--line)" strokeDasharray="2 3" />
            <text x={336} y={yOf(l.lat) + (phone ? 7 : 4)} className="svg-label" style={{ fontSize: phone ? 20 : undefined }}>
              {phone ? l.name.replace("Tropic of ", "") : l.name}
            </text>
          </g>
        ))}
        {[90, -90].map((lat) => (
          <text
            key={lat}
            x={CX}
            y={lat > 0 ? CY - R - (phone ? 4 : 6) : CY + R + (phone ? 20 : 16)}
            textAnchor="middle"
            className="svg-small"
            style={{ fontSize: phone ? 20 : undefined }}
          >
            {lat > 0 ? "N Pole" : "S Pole"}
          </text>
        ))}
        <text x={CX + 24} y={yOf(27)} className="svg-small" style={{ fontWeight: 700, fontSize: phone ? 20 : undefined }}>
          ← Rajasthan
        </text>
      </svg>
    </DiagramFrame>
  );
}

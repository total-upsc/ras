import { useState } from "react";
import { DiagramFrame, type DiagramProps, usePhone } from "./Frame";

type DateId = "jun" | "sep" | "dec" | "mar";

const DATES: Record<DateId, { label: string; title: string; x: number; y: number; overhead: string; raj: string; lean: number }> = {
  jun: {
    label: "21 June",
    title: "Summer solstice",
    x: 120,
    y: 150,
    overhead: "Sun overhead on the TROPIC OF CANCER (23½° N).",
    raj: "LONGEST day in Rajasthan (~13 h 27 min at Banswara), shortest night. International Day of Yoga.",
    lean: 1,
  },
  sep: { label: "23 September", title: "Equinox", x: 300, y: 50, overhead: "Sun overhead on the EQUATOR.", raj: "Day = night = 12 h everywhere.", lean: 0 },
  dec: {
    label: "22 December",
    title: "Winter solstice",
    x: 480,
    y: 150,
    overhead: "Sun overhead on the TROPIC OF CAPRICORN (23½° S).",
    raj: "SHORTEST day in Rajasthan - and shorter still the farther north you go (Ganganagar < Banswara).",
    lean: -1,
  },
  mar: { label: "21 March", title: "Equinox", x: 300, y: 250, overhead: "Sun overhead on the EQUATOR.", raj: "Day = night = 12 h everywhere.", lean: 0 },
};

const TILT = 23.5;

/** The Earth at its 4 key dates. The axis always points the same way; that tilt makes the seasons. */
export default function Orbit({ props }: DiagramProps) {
  const [sel, setSel] = useState<DateId>((props?.date as DateId) ?? "jun");
  const phone = usePhone();
  const d = DATES[sel];

  return (
    <DiagramFrame
      title="Earth's orbit: solstices and equinoxes"
      hint="Tap a date"
      info={
        <span>
          <strong>
            {d.label} - {d.title}.
          </strong>{" "}
          {d.overhead} {d.raj}
        </span>
      }
    >
      <svg viewBox={`0 -24 600 ${phone ? 362 : 350}`} role="img" aria-label="Earth orbit around the sun">
        <ellipse cx={300} cy={150} rx={180} ry={100} fill="none" stroke="var(--line)" strokeWidth={2} strokeDasharray="5 5" />
        <circle cx={300} cy={150} r={30} fill="#f6c343" />
        <text x={300} y={155} textAnchor="middle" className="svg-label" style={{ stroke: "none", fontSize: phone ? 21 : undefined }}>
          SUN
        </text>
        {(Object.keys(DATES) as DateId[]).map((id) => {
          const p = DATES[id];
          const on = id === sel;
          // which side faces the sun: the lit half points towards (300,150)
          const angle = (Math.atan2(150 - p.y, 300 - p.x) * 180) / Math.PI;
          return (
            <g key={id} className="hot" transform={`translate(${p.x},${p.y})`} onClick={() => setSel(id)}>
              <circle r={on ? 26 : 22} fill="#1f3b57" stroke={on ? "var(--accent)" : "var(--ink-3)"} strokeWidth={on ? 3 : 1} />
              <path d={`M0,${-(on ? 26 : 22)} A${on ? 26 : 22},${on ? 26 : 22} 0 0 1 0,${on ? 26 : 22} Z`} fill="#8fc4ea" transform={`rotate(${angle})`} />
              {/* axis, always tilted the same way (north leans to the left/top-right in this drawing) */}
              <line x1={0} y1={-34} x2={0} y2={34} stroke="var(--bad)" strokeWidth={2} transform={`rotate(${TILT})`} />
              <text y={p.y < 150 ? -40 : 48} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 22 : undefined }}>
                {p.label}
              </text>
            </g>
          );
        })}
        <text x={10} y={phone ? 330 : 318} className="svg-small" style={{ fontSize: phone ? 21 : undefined }}>
          {phone
            ? "Red line = axis, always tilted 23½° this way"
            : "Red line = Earth's axis, tilted 23½° and always pointing the same way. Lit half faces the sun."}
        </text>
      </svg>
    </DiagramFrame>
  );
}

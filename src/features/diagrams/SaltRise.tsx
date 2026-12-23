import { useState } from "react";
import { DiagramFrame, usePhone, type DiagramProps } from "./Frame";

// [title, text, water level y, climbing, salt on top, salt washed down]
const STEPS: [string, string, number, boolean, number, boolean][] = [
  ["A normal field", "Water is deep. Salt sleeps far below.", 250, false, 0, false],
  ["Too much canal water", "Extra water sinks and the WATER TABLE rises.", 170, false, 0, false],
  ["Capillary action", "Water climbs through tiny gaps, as in a paper towel. It carries SALT.", 150, true, 0, false],
  ["The sun dries it", "Water goes into the air. SALT stays on top: a white crust, REH.", 150, true, 9, false],
  ["Add gypsum", "GYPSUM loosens the salt so that water can take it away.", 170, false, 5, false],
  ["Leaching", "Good water WASHES the salt down, and drains take it out. The crop returns.", 250, false, 0, true],
];

/** How salt climbs to the top of a canal field, and how it is sent back. */
export default function SaltRise(_: DiagramProps) {
  const phone = usePhone();
  const [i, setI] = useState(0);
  const [title, text, level, climb, salt, wash] = STEPS[i]!;
  const sick = salt > 0;
  const f = { fontSize: phone ? 24 : 15, strokeWidth: phone ? 6 : 4 };
  return (
    <DiagramFrame
      title="How salt climbs up"
      info={
        <span>
          <strong>{title}.</strong> {text}
        </span>
      }
    >
      <svg viewBox="0 0 600 310" role="img" aria-label={title} style={{ borderRadius: 10, background: "var(--surface-2)" }}>
        <circle cx={540} cy={44} r={i === 3 ? 28 : 20} fill="#f2b632" style={{ transition: "all .6s" }} />
        <rect y={110} width={600} height={200} fill="var(--thar)" />
        <rect width={600} height={210} fill="#3f97d6" opacity={0.75} style={{ transform: `translateY(${level}px)`, transition: "transform 1s" }} />
        {Array.from({ length: 12 }, (_x, k) => (
          <rect
            key={k}
            x={30 + k * 48}
            width={9}
            height={9}
            fill="#ffffff"
            style={{ transform: `translateY(${salt ? 101 : climb ? 128 + (k % 3) * 8 : 274 + (k % 2) * 14}px)`, transition: "transform 1.2s" }}
          />
        ))}
        <rect y={110 - salt} width={600} height={salt} fill="#ffffff" style={{ transition: "all .8s" }} />
        {(climb || wash) &&
          Array.from({ length: 8 }, (_x, k) => (
            <path key={k} d={wash ? `M${54 + k * 70},114 V244` : `M${54 + k * 70},${level} V114`} stroke="#bfe6ff" strokeWidth={5} strokeDasharray="9 9">
              <animate attributeName="stroke-dashoffset" from="36" to="0" dur="1s" repeatCount="indefinite" />
            </path>
          ))}
        {[80, 180, 280, 380, 480].map((x) => (
          <path
            key={x}
            d={sick ? `M${x},${108 - salt} q4,-26 24,-22` : `M${x},108 v-46 m0,20 q-15,-3 -16,-22 m16,22 q15,-3 16,-22`}
            fill="none"
            stroke={sick ? "#a5673f" : "#5cb85c"}
            strokeWidth={6}
            strokeLinecap="round"
          />
        ))}
        <text x={14} y={302} className="svg-label" style={f}>
          Groundwater
        </text>
        {salt > 0 && (
          <text x={14} y={34} className="svg-label" style={f}>
            Salt on top (reh)
          </text>
        )}
      </svg>
      <div className="row" style={{ marginTop: 8 }}>
        <button type="button" className="btn small" disabled={i === 0} onClick={() => setI(i - 1)}>
          Back
        </button>
        <span className="faint">
          {i + 1} / {STEPS.length}
        </span>
        <span className="spacer" />
        <button type="button" className="btn small primary" onClick={() => setI((i + 1) % STEPS.length)}>
          {i === STEPS.length - 1 ? "Start again" : "Next"}
        </button>
      </div>
    </DiagramFrame>
  );
}

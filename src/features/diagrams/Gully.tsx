import { useState } from "react";
import { DiagramFrame, type DiagramProps } from "./Frame";

const STEPS: [string, string, string][] = [
  ["Heavy rain on loose soil", "Water runs off fast over soft alluvium instead of soaking in.", "M0,90 H600"],
  ["Small gullies are cut", "The running water cuts narrow channels.", "M0,90 H110 L122,112 L134,90 H280 L294,118 L308,90 H450 L462,110 L474,90 H600"],
  [
    "Gullies deepen and join",
    "Each rain cuts deeper and wider; side gullies meet.",
    "M0,90 H80 L112,168 L150,96 L176,104 L206,150 L240,90 H258 L298,190 L340,92 H372 L398,142 L420,98 L464,172 L506,90 H600",
  ],
  [
    "Badland = BEEHAD",
    "Only sharp ridges are left; no farming. Dholpur, Karauli, S. Madhopur, Kota. Fix: bunds, trees, gully plugs.",
    "M0,108 L30,176 L58,104 L92,204 L132,98 L158,182 L190,112 L228,210 L262,102 L302,220 L344,100 L374,188 L406,110 L446,212 L486,100 L520,190 L552,108 L580,170 L600,112",
  ],
];

/** Ravine formation in four steps. */
export default function Gully(_: DiagramProps) {
  const [i, setI] = useState(0);
  const [title, text, top] = STEPS[i]!;
  return (
    <DiagramFrame
      title="How a ravine (beehad) forms"
      info={
        <span>
          <strong>
            {i + 1}. {title}
          </strong>{" "}
          - {text}
        </span>
      }
    >
      <svg viewBox="0 0 600 250" role="img" aria-label={title}>
        {i < 3 &&
          Array.from({ length: 24 }, (_v, k) => (
            <line
              key={k}
              x1={18 + k * 25}
              y1={14 + (k % 3) * 14}
              x2={12 + k * 25}
              y2={32 + (k % 3) * 14}
              stroke="var(--info)"
              strokeWidth={2}
              strokeLinecap="round"
            />
          ))}
        <path d={`${top} V250 H0Z`} fill="#c79a5f" stroke="#7a5630" strokeWidth={2} strokeLinejoin="round" />
        <path d="M0,232 H600 V250 H0Z" fill="#8d6b45" />
      </svg>
      <div className="row" style={{ marginTop: 8 }}>
        <button type="button" className="btn small" disabled={i === 0} onClick={() => setI(i - 1)}>
          Back
        </button>
        <span className="faint">Step {i + 1} of 4</span>
        <span className="spacer" />
        <button type="button" className="btn small primary" onClick={() => setI((i + 1) % 4)}>
          {i === 3 ? "Start again" : "Next step"}
        </button>
      </div>
    </DiagramFrame>
  );
}

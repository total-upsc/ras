import { useState } from "react";
import { DiagramFrame, usePhone, type DiagramProps } from "./Frame";

type Step = "dry" | "wet" | "hot";
// kept = share of the water that stays in the pot; shown as a picture, not a measured value
const POTS = [
  { name: "Sandy", grain: 13, color: "#dcb469", kept: 0.25 },
  { name: "Alluvial", grain: 7, color: "#a98556", kept: 0.6 },
  { name: "Black", grain: 3.5, color: "#4c4f5a", kept: 0.9 },
];
const TEXT: Record<Step, [string, string]> = {
  dry: ["Same water in all three pots.", "Which pot will lose the most? Guess, then pour."],
  wet: ["Look at the glasses below.", "Water ran out of SAND. CLAY in black soil held it."],
  hot: ["Three hot days later.", "The plant in SAND dried up. That is why sandy soil is THIRSTY and needs water often."],
};

/** Pour the same water into sand, alluvium and black soil. */
export default function SoilWater(_: DiagramProps) {
  const phone = usePhone();
  const [step, setStep] = useState<Step>("dry");
  const f = { fontSize: phone ? 25 : 17, strokeWidth: phone ? 6 : 4 };
  return (
    <DiagramFrame
      title="Which soil holds water?"
      hint={phone ? undefined : "Idea picture, not to scale"}
      info={
        <span>
          <strong>{TEXT[step][0]}</strong> {TEXT[step][1]}
        </span>
      }
    >
      <svg
        viewBox="0 0 600 350"
        role="img"
        aria-label="Three pots of soil with a glass below each"
        style={{ borderRadius: 10, background: "var(--surface-2)" }}
      >
        {POTS.map((p, i) => {
          const x = 30 + i * 190;
          const gap = p.grain * 2 + 3;
          const cols = Math.floor(156 / gap);
          const rows = Math.floor(116 / gap);
          const left = step === "dry" ? 0 : step === "wet" ? p.kept : Math.max(0, p.kept - 0.3);
          const dead = step === "hot" && left < 0.05;
          return (
            <g key={p.name}>
              <rect x={x} y={90} width={160} height={120} fill="var(--surface)" />
              <rect x={x} y={90} width={160} height={120} fill="#3f97d6" style={{ opacity: left, transition: "opacity 1.2s" }} />
              {Array.from({ length: cols * rows }, (_x, k) => (
                <circle
                  key={k}
                  cx={x + (160 - cols * gap) / 2 + gap * ((k % cols) + 0.5)}
                  cy={90 + (120 - rows * gap) / 2 + gap * (Math.floor(k / cols) + 0.5)}
                  r={p.grain}
                  fill={p.color}
                />
              ))}
              <rect x={x} y={90} width={160} height={120} fill="none" stroke="var(--ink-3)" strokeWidth={4} />
              <path
                d={dead ? `M${x + 80},88 q4,-26 26,-22` : `M${x + 80},88 v-46 m0,20 q-16,-3 -17,-22 m17,22 q16,-3 17,-22`}
                fill="none"
                stroke={dead ? "#a5673f" : "#5cb85c"}
                strokeWidth={6}
                strokeLinecap="round"
              />
              {step === "wet" && (
                <path d={`M${x + 80},212 V250`} stroke="#5fb8ec" strokeWidth={2 + (1 - p.kept) * 8} strokeDasharray="7 7">
                  <animate attributeName="stroke-dashoffset" from="28" to="0" dur=".8s" repeatCount="indefinite" />
                </path>
              )}
              <rect
                x={x + 45}
                y={306 - (1 - p.kept) * 56}
                width={70}
                height={(1 - p.kept) * 56}
                fill="#3f97d6"
                style={{ opacity: step === "dry" ? 0 : 1, transition: "opacity 1.2s" }}
              />
              <path d={`M${x + 43},248 V308 H${x + 117} V248`} fill="none" stroke="var(--ink-3)" strokeWidth={4} />
              <text x={x + 80} y={338} textAnchor="middle" className="svg-label" style={f}>
                {p.name}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="row" style={{ marginTop: 8, gap: 8 }}>
        <button type="button" className="btn small primary" disabled={step === "hot"} onClick={() => setStep(step === "dry" ? "wet" : "hot")}>
          {step === "dry" ? "Pour water" : "Wait 3 hot days"}
        </button>
        <button type="button" className="btn small" onClick={() => setStep("dry")}>
          Reset
        </button>
      </div>
    </DiagramFrame>
  );
}

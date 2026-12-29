import { useState } from "react";
import { DiagramFrame, Seg, type DiagramProps } from "./Frame";

type Land = "hill" | "flat";
const STEPS = [
  { name: "1 Cut", text: "Trees are cut and left to dry." },
  { name: "2 Burn", text: "Dry wood is burnt. The ash feeds the soil." },
  { name: "3 Sow", text: "Maize and other seeds are sown in the ash." },
  { name: "4 Leave", text: "After 2 or 3 years the soil is tired. The family moves to a new patch." },
];
const LOSS: Record<Land, string> = {
  hill: "On a slope, rain also carries the bare soil down.",
  flat: "On flat land less soil is lost, but the forest is still gone.",
};
const ground = (land: Land, x: number) => (land === "hill" ? 90 + x * 0.27 : 215);

/** Shifting farming in four steps: Chimata on the slope, Dajia on flat land. */
export default function HillFarm(_: DiagramProps) {
  const [land, setLand] = useState<Land>("hill");
  const [step, setStep] = useState(0);
  const y = (x: number) => ground(land, x);
  const soil = ["#7a6a45", "#4a4038", "#5a4a35", "#b58a5a"][step]!;
  return (
    <DiagramFrame
      title="Shifting farming, step by step"
      info={
        <span>
          <strong>{land === "hill" ? "Hill slope = CHIMATA." : "Flat land = DAJIA."}</strong> {STEPS[step]!.text} {step === 3 && LOSS[land]}
        </span>
      }
    >
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg<Land>
          label="Land"
          value={land}
          onChange={setLand}
          options={[
            ["hill", "Hill slope"],
            ["flat", "Flat land"],
          ]}
        />
      </div>
      <svg viewBox="0 0 600 290" role="img" aria-label={`Shifting farming, ${STEPS[step]!.name}`} style={{ borderRadius: 12 }}>
        <rect width="600" height="290" fill="var(--sea)" opacity="0.45" />
        <path d={`M0,${y(0)} L600,${y(600)} V290 H0 Z`} fill={soil} style={{ transition: "fill 0.5s" }} />
        {Array.from({ length: 13 }, (_x, i) => {
          const x = 34 + i * 44;
          const g = y(x);
          // the first and last trees stay: only the middle patch is cut
          if (i < 2 || i > 10 || (step === 0 && i % 3 === 0))
            return (
              <g key={i}>
                <path d={`M${x},${g + 4} V${g - 30}`} stroke="#6b4a2c" strokeWidth="7" />
                <circle cx={x} cy={g - 46} r="24" fill="#2f7a45" />
              </g>
            );
          if (step === 0)
            return (
              <g key={i}>
                <path d={`M${x - 20},${g - 4} L${x + 20},${g + (land === "hill" ? 6 : -4)}`} stroke="#6b4a2c" strokeWidth="9" strokeLinecap="round" />
                <path d={`M${x},${g + 4} v-10`} stroke="#8a6238" strokeWidth="11" />
              </g>
            );
          if (step === 1)
            return (
              <g key={i}>
                <path d={`M${x - 14},${g + 2} q2,-26 14,-46 q12,22 14,46 Z`} fill="#f0762f" />
                <path d={`M${x - 7},${g + 2} q1,-14 7,-24 q6,12 7,24 Z`} fill="#ffd23f" />
                <circle cx={x + 6} cy={g - 66 - (i % 3) * 8} r="12" fill="#8a8f98" opacity="0.5" />
              </g>
            );
          if (step === 2)
            return (
              <g key={i} stroke="#6fb84a" strokeWidth="4" fill="none">
                {[-12, 4].map((o) => (
                  <path key={o} d={`M${x + o},${g + 2} v-44 M${x + o},${g - 14} l10,-10 M${x + o},${g - 24} l-10,-10`} />
                ))}
              </g>
            );
          return land === "hill" ? (
            <path key={i} d={`M${x - 14},${g + 4} q16,22 30,34`} stroke="#7a5228" strokeWidth="5" fill="none" />
          ) : (
            <path key={i} d={`M${x},${g + 2} l-5,-12 M${x},${g + 2} l5,-12`} stroke="#9a8a4a" strokeWidth="3" />
          );
        })}
      </svg>
      <div className="seg" role="group" aria-label="Step" style={{ marginTop: 10 }}>
        {STEPS.map((s, i) => (
          <button key={s.name} type="button" aria-pressed={step === i} onClick={() => setStep(i)}>
            {s.name}
          </button>
        ))}
      </div>
    </DiagramFrame>
  );
}

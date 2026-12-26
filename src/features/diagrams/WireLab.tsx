import { useEffect, useState } from "react";
import { DiagramFrame, Seg, usePhone, type DiagramProps } from "./Frame";

type Wire = "bare" | "marked" | "under";
const WIRES: Record<Wire, { label: string; path: [number, number][]; good: boolean; text: string }> = {
  bare: {
    label: "Bare wire",
    path: [
      [250, 0],
      [262, 128],
    ],
    good: false,
    text: "It hit the wire. The eyes of a godawan look to the SIDES, so it hardly sees a thin wire in front. It is heavy and cannot turn fast.",
  },
  marked: {
    label: "With markers",
    path: [
      [170, -58],
      [440, -20],
    ],
    good: true,
    text: "The moving discs warn it early, so it can rise in time. Markers help, but they do not save every bird.",
  },
  under: {
    label: "Underground",
    path: [
      [250, 0],
      [440, 0],
    ],
    good: true,
    text: "No wire in the sky, no danger. This is the safest way, but it costs more.",
  },
};

/** Send a godawan past three kinds of power line. */
export default function WireLab(_: DiagramProps) {
  const [wire, setWire] = useState<Wire>("bare");
  // 0 = waiting, 1 and 2 = parts of the flight, 3 = landed
  const [step, setStep] = useState(0);
  const phone = usePhone();
  useEffect(() => {
    if (step === 0 || step === 3) return;
    const t = setTimeout(() => setStep(step + 1), 900);
    return () => clearTimeout(t);
  }, [step]);
  const w = WIRES[wire];
  const [x, y] = step === 0 ? [0, 0] : w.path[Math.min(step, 2) - 1]!;
  const fell = !w.good && step >= 2;
  return (
    <DiagramFrame
      title="Godawan and the power line"
      controls={
        <button type="button" className="btn small primary" disabled={step === 1 || step === 2} onClick={() => setStep(step === 3 ? 0 : 1)}>
          {step === 3 ? "Bring it back" : "Fly"}
        </button>
      }
      info={
        step === 3 ? (
          <span>
            <span className={`chip ${w.good ? "good" : "bad"}`}>{w.good ? "Safe" : "Lost"}</span> {w.text}
          </span>
        ) : (
          <span className="muted">Choose a line, then press Fly.</span>
        )
      }
    >
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg<Wire>
          label="Power line"
          value={wire}
          onChange={(v) => {
            setWire(v);
            setStep(0);
          }}
          options={(Object.keys(WIRES) as Wire[]).map((k) => [k, WIRES[k].label])}
        />
      </div>
      <svg viewBox="0 0 600 300" role="img" aria-label={`Godawan and a power line: ${w.label}`} style={{ borderRadius: 12 }}>
        <rect width="600" height="300" fill="var(--sea)" opacity="0.45" />
        <rect y="246" width="600" height="54" fill="var(--thar)" />
        {Array.from({ length: 24 }, (_x, i) => (
          <path key={i} d={`M${i * 26 + 8},250 l-4,-15 M${i * 26 + 8},250 l1,-18 M${i * 26 + 8},250 l6,-14`} stroke="#8f9a3c" strokeWidth="2.5" />
        ))}
        {wire === "under" ? (
          <g>
            <path d="M0,280 H600" stroke="#d9553f" strokeWidth="5" strokeDasharray="16 7" />
            <text x="586" y={phone ? 272 : 271} textAnchor="end" className="svg-label" style={{ fontSize: phone ? 23 : 15, strokeWidth: 3 }}>
              cable
            </text>
          </g>
        ) : (
          <g stroke="#7c828c" fill="none">
            <path d="M330,40 V250 M298,62 H362 M298,96 H362" strokeWidth="7" />
            {/* the line runs towards us, so it is drawn wide apart */}
            <path d="M298,62 L210,20 M362,62 L520,8 M298,96 L170,60 M362,96 L560,52" strokeWidth="2" />
            {wire === "marked" &&
              [
                [254, 41],
                [234, 78],
                [280, 53],
                [205, 70],
                [440, 35],
                [460, 74],
                [400, 49],
                [510, 63],
              ].map(([a, b]) => <circle key={`${a}`} cx={a} cy={b} r="8" fill="#f0b429" stroke="#c5533f" strokeWidth="3" />)}
          </g>
        )}
        <g
          style={{
            transform: `translate(${x}px, ${y}px) rotate(${fell ? 70 : 0}deg)`,
            transformOrigin: "60px 100px",
            transition: step === 0 ? "none" : "transform 0.9s linear",
          }}
        >
          <ellipse cx="60" cy="100" rx="30" ry="14" fill="#a8763e" />
          <path d="M84,96 L104,74" stroke="#efe6d2" strokeWidth="10" strokeLinecap="round" />
          <circle cx="107" cy="70" r="8" fill="#efe6d2" />
          <path d="M100,64 q8,-8 14,0" stroke="#22262b" strokeWidth="5" fill="none" />
          <path d="M114,71 l13,3" stroke="#c9a25a" strokeWidth="4" />
          <path d="M66,94 L40,58 L78,88 Z" fill="#7a5228" />
          <path d="M34,104 L14,112" stroke="#7a5228" strokeWidth="7" strokeLinecap="round" />
        </g>
      </svg>
    </DiagramFrame>
  );
}

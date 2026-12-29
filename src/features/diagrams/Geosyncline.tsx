import { useState } from "react";
import { DiagramFrame, type DiagramProps, usePhone } from "./Frame";

const STEPS = [
  {
    title: "1 · A sinking sea-trough",
    text: "The Tethys lies between Angaraland (north) and Gondwanaland (south). Rivers from both sides pour sediment in; the floor keeps sinking, so layers pile up very thick. That is a GEOSYNCLINE.",
  },
  {
    title: "2 · The squeeze",
    text: "Gondwana's Indian block drifts north towards Angaraland (Eurasia). The soft sediment in the trough is caught between them like cloth between two hands.",
  },
  {
    title: "3 · Fold mountains + plains",
    text: "The layers fold and rise as the HIMALAYA (young fold mountains). Snow-fed rivers fill the low trough in front with alluvium → NORTHERN GREAT PLAIN. The western old sea bed, lifted, keeps its salt → THAR.",
  },
];

/** Three-step story of the Tethys geosyncline. */
export default function Geosyncline({ props }: DiagramProps) {
  const [step, setStep] = useState(typeof props?.step === "number" ? (props.step as number) : 0);
  const phone = usePhone();
  const s = STEPS[step]!;
  const squeeze = step === 0 ? 0 : step === 1 ? 40 : 70;
  const layers = ["#d9c08a", "#c9a96b", "#e0cfa2", "#bf9c5e"];

  return (
    <DiagramFrame
      title="Tethys geosyncline"
      controls={
        <div className="row">
          <button type="button" className="btn small" disabled={step === 0} onClick={() => setStep(step - 1)}>
            Back
          </button>
          <button type="button" className="btn small primary" disabled={step === 2} onClick={() => setStep(step + 1)}>
            Next
          </button>
        </div>
      }
      info={
        <span>
          <strong>{s.title}.</strong> {s.text}
        </span>
      }
    >
      <svg viewBox="0 0 600 260" role="img" aria-label={s.title}>
        <rect width="600" height="260" fill="var(--surface)" />
        {/* the two old lands */}
        <g style={{ transition: "transform .8s ease" }} transform={`translate(${squeeze},0)`}>
          <path d="M0,90 L150,90 L170,110 L170,232 L0,232Z" fill="#c9d3c0" stroke="#62705a" />
          <text x={phone ? 82 : 70} y="80" textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 20 : undefined }}>
            Angaraland (N)
          </text>
        </g>
        <g style={{ transition: "transform .8s ease" }} transform={`translate(${-squeeze},0)`}>
          <path d="M430,110 L450,90 L600,90 L600,232 L430,232Z" fill="var(--gondwana-soft)" stroke="var(--gondwana)" />
          <text x="525" y={phone ? 84 : 80} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 20 : undefined }}>
            {phone ? "Gondwana (S)" : "Gondwana / India (S)"}
          </text>
          {step > 0 && <path d="M470,60 L420,60" stroke="var(--accent)" strokeWidth={4} markerEnd="url(#arrow)" />}
        </g>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10z" fill="var(--accent)" />
          </marker>
        </defs>

        {step === 0 && (
          <>
            <path d="M170,110 Q300,250 430,110 L430,90 L170,90Z" fill="var(--tethys)" opacity={0.35} />
            {layers.map((c, i) => (
              <path key={c} d={`M${185 + i * 8},${150 + i * 18} Q300,${236 - i * 6} ${415 - i * 8},${150 + i * 18}`} fill="none" stroke={c} strokeWidth={9} />
            ))}
            <text x="300" y="120" textAnchor="middle" className="svg-label" style={{ fill: "var(--tethys)", fontSize: phone ? 22 : undefined }}>
              TETHYS SEA
            </text>
            <path d="M120,95 Q160,100 190,135" stroke="var(--info)" fill="none" strokeDasharray="4 3" markerEnd="url(#arrow)" />
            <path d="M480,95 Q440,100 410,135" stroke="var(--info)" fill="none" strokeDasharray="4 3" markerEnd="url(#arrow)" />
            <text x="300" y="252" textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 21 : undefined }}>
              {phone ? "layers pile up as the floor sinks" : "sediment layers keep piling up as the floor sinks"}
            </text>
          </>
        )}
        {step === 1 && (
          <>
            <path d="M210,110 Q300,210 390,110 L390,90 L210,90Z" fill="var(--tethys)" opacity={0.3} />
            {layers.map((c, i) => (
              <path
                key={c}
                d={`M${215 + i * 4},${120 + i * 18} Q260,${100 + i * 18} 300,${135 + i * 18} T${385 - i * 4},${120 + i * 18}`}
                fill="none"
                stroke={c}
                strokeWidth={10}
              />
            ))}
            <text x="300" y="252" textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 21 : undefined }}>
              layers start to buckle
            </text>
          </>
        )}
        {step === 2 && (
          <>
            {layers.map((c, i) => (
              <path key={c} d={`M${240},${110 + i * 16} Q270,${30 + i * 16} 300,${90 + i * 16} T360,${110 + i * 16}`} fill="none" stroke={c} strokeWidth={12} />
            ))}
            <path d="M245,80 L275,22 L300,70 L325,30 L355,80" fill="#fff" opacity={0.85} />
            <text x="300" y={phone ? 20 : 16} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 20 : undefined }}>
              HIMALAYA (young fold mts)
            </text>
            <rect x="355" y="110" width="45" height="20" fill="var(--plain)" opacity={0.8} />
            <text x={phone ? 430 : 378} y={phone ? 152 : 145} textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 21 : undefined }}>
              Great Plain
            </text>
            <text x="300" y="252" textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 21 : undefined }}>
              {phone ? "Thar = the lifted western sea bed" : "Tethys closed · Thar = its lifted western bed (salt lakes)"}
            </text>
          </>
        )}
      </svg>
      <div className="row" style={{ justifyContent: "center", marginTop: 6 }}>
        {STEPS.map((x, i) => (
          <button key={x.title} type="button" className="chip" aria-pressed={i === step} onClick={() => setStep(i)}>
            {x.title}
          </button>
        ))}
      </div>
    </DiagramFrame>
  );
}

import { useState } from "react";
import { figure, isFigure, PATTERNS, type Pattern, type PatternKey } from "@/content/figures";
import { DiagramFrame, type DiagramProps } from "./Frame";
import { FigureSvg } from "./FigureSvg";

export function Stepper(p: { label: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="row" style={{ gap: 8, flexWrap: "nowrap" }}>
      <span>{p.label}</span>
      <span className="spacer" />
      <button type="button" className="btn small" aria-label={`Less: ${p.label}`} disabled={p.value <= p.min} onClick={() => p.onChange(p.value - 1)}>
        -
      </button>
      <strong style={{ width: 22, textAlign: "center" }}>{p.value}</strong>
      <button type="button" className="btn small" aria-label={`More: ${p.label}`} disabled={p.value >= p.max} onClick={() => p.onChange(p.value + 1)}>
        +
      </button>
    </div>
  );
}

/** One formula figure: change its size, say the answer, then see the working. Props: pattern. */
export default function PatternLab({ props }: DiagramProps) {
  const key = (typeof props?.pattern === "string" && props.pattern in PATTERNS ? props.pattern : "fan") as PatternKey;
  const p: Pattern = PATTERNS[key];
  const [a, setA] = useState(p.a.start);
  const [b, setB] = useState(p.b?.start ?? 1);
  const [open, setOpen] = useState(false);
  const id = p.id(a, b);
  if (!isFigure(id)) return null;
  const [steps] = p.work(a, b);
  return (
    <DiagramFrame title={p.title} info={open ? <strong>{steps}</strong> : <span className="muted">Say the answer, then tap Show working.</span>}>
      <FigureSvg f={figure(id)} label={p.title} />
      <div className="stack" style={{ gap: 6, marginTop: 10, maxWidth: 340 }}>
        <Stepper label={p.a.label} value={a} min={p.a.min} max={p.a.max} onChange={(n) => (setA(n), setOpen(false))} />
        {p.b && <Stepper label={p.b.label} value={b} min={p.b.min} max={p.b.max} onChange={(n) => (setB(n), setOpen(false))} />}
      </div>
      <button type="button" className="btn small primary" style={{ marginTop: 8 }} onClick={() => setOpen(!open)}>
        {open ? "Hide working" : "Show working"}
      </button>
    </DiagramFrame>
  );
}

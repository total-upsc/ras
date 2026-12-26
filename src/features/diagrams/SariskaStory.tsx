import { useState } from "react";
import { DiagramFrame, type DiagramProps } from "./Frame";

// lit = tigers known for that year; big = what stands in large letters
const STEPS: { year: string; lit: number; big: string; text: string }[] = [
  { year: "2005", lit: 0, big: "0", text: "Not one tiger is left. Poachers killed them for skin and bones." },
  { year: "2008", lit: 1, big: "First one", text: "28 June: a tiger from RANTHAMBORE comes by HELICOPTER. More follow." },
  { year: "2012", lit: 3, big: "Cubs!", text: "The first cubs are seen. The new tigers feel at home." },
  { year: "2025", lit: 50, big: "50", text: "Cubs grow up and have cubs of their own." },
  { year: "2026", lit: 56, big: "56", text: "Second only to Ranthambore (72). A world first: a lost tiger forest is full again." },
];

/** From no tiger to 56: each dot is one tiger. */
export default function SariskaStory(_: DiagramProps) {
  const [at, setAt] = useState(0);
  const s = STEPS[at]!;
  return (
    <DiagramFrame
      title="Sariska: from 0 to 56"
      info={
        <span>
          <strong>{s.year}.</strong> {s.text}
        </span>
      }
    >
      <div className="row" style={{ marginBottom: 10 }}>
        <strong style={{ fontSize: 30 }}>{s.big}</strong>
        <span className="spacer" />
        <span className="muted">{s.year}</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(14, 1fr)", gap: 5, maxWidth: 460, margin: "0 auto 14px" }} aria-hidden>
        {Array.from({ length: 56 }, (_x, i) => (
          <span
            key={i}
            style={{
              aspectRatio: "1",
              borderRadius: "50%",
              background: i < s.lit ? "#f08a24" : "var(--surface-2)",
              border: "1px solid var(--line)",
              transition: `background 0.3s ${i * 8}ms`,
            }}
          />
        ))}
      </div>
      <div className="seg" role="group" aria-label="Year">
        {STEPS.map((x, i) => (
          <button key={x.year} type="button" aria-pressed={at === i} onClick={() => setAt(i)}>
            {x.year}
          </button>
        ))}
      </div>
    </DiagramFrame>
  );
}

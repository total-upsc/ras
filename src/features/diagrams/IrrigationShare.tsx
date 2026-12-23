import { useState } from "react";
import { DiagramFrame, PickChips, usePhone, type DiagramProps } from "./Frame";

const SOURCES = [
  { name: "Tubewell", n: 50, color: "#3f6fd6", text: "49.94%, about HALF of all fields. Most in JAIPUR." },
  { name: "Well", n: 24, color: "#5fb0e6", text: "24.41%. Most in JAIPUR. With tubewells, 3 of every 4 fields use GROUNDWATER." },
  { name: "Canal", n: 23, color: "#1fa39a", text: "23.05%. Most in SRI GANGANAGAR." },
  { name: "Pond and others", n: 3, color: "#d29a2e", text: "Ponds give only 0.43%. Most in BHILWARA, then PALI." },
];

/** Hundred small fields, coloured by the source that waters them. */
export default function IrrigationShare(_: DiagramProps) {
  const phone = usePhone();
  const [sel, setSel] = useState<string | null>(null);
  const cols = phone ? 10 : 20;
  const size = 600 / cols;
  const cells = SOURCES.flatMap((s) => Array.from({ length: s.n }, () => s));
  const cur = SOURCES.find((s) => s.name === sel);
  return (
    <DiagramFrame
      title="100 irrigated fields"
      info={
        cur ? (
          <span>
            <strong>{cur.name}</strong> - {cur.text}
          </span>
        ) : (
          <span className="muted">Which source waters the most fields? Guess, then tap.</span>
        )
      }
    >
      <svg viewBox={`0 0 600 ${(100 / cols) * size}`} role="img" aria-label="100 fields coloured by the source of their water">
        {cells.map((s, i) => (
          <rect
            key={i}
            className="hot"
            x={(i % cols) * size + 2}
            y={Math.floor(i / cols) * size + 2}
            width={size - 4}
            height={size - 4}
            rx={5}
            fill={s.color}
            opacity={!cur || cur === s ? 1 : 0.2}
            style={{ transition: "opacity .3s" }}
            onClick={() => setSel(sel === s.name ? null : s.name)}
          />
        ))}
      </svg>
      <PickChips items={SOURCES.map((s) => [s.name, s.name])} value={sel} onPick={setSel} colors={SOURCES.map((s) => s.color)} />
    </DiagramFrame>
  );
}

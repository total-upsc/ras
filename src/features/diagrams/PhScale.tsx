import { useState } from "react";
import { DiagramFrame, usePhone, type DiagramProps } from "./Frame";

const kindOf = (v: number): [string, string] =>
  v < 7
    ? ["ACIDIC soil.", "Below 7. Lime is added to cure it."]
    : v === 7
      ? ["NEUTRAL.", "Exactly 7. Plants are happy near this."]
      : v <= 8
        ? ["ALKALINE, but mild.", "Above 7. Most crops still grow."]
        : v <= 8.5
          ? ["ALKALINE by the book.", "Your book draws the line at 8."]
          : ["ALKALI (sodic) soil: a problem.", "Above 8.5. Cure: GREEN MANURE (guar), GYPSUM, rock phosphate."];

/** Slide the pH of a field from acidic to alkaline. */
export default function PhScale(_: DiagramProps) {
  const phone = usePhone();
  const [ph, setPh] = useState(7);
  const x = (v: number) => 40 + ((v - 4) / 6) * 520;
  const [name, text] = kindOf(ph);
  const f = { fontSize: phone ? 24 : 15, strokeWidth: phone ? 6 : 4 };
  const sick = ph > 8.5 || ph < 5.5;
  return (
    <DiagramFrame
      title="Is the soil alkaline?"
      info={
        <span>
          <strong>
            pH {ph}: {name}
          </strong>{" "}
          {text}
        </span>
      }
    >
      <svg viewBox="0 0 600 220" role="img" aria-label={`pH scale at ${ph}`} style={{ borderRadius: 10, background: "var(--surface-2)" }}>
        <defs>
          <linearGradient id="ph-bar">
            <stop offset="0%" stopColor="#d9534f" />
            <stop offset="50%" stopColor="#5cb85c" />
            <stop offset="100%" stopColor="#5b6fd6" />
          </linearGradient>
        </defs>
        <rect x={40} y={120} width={520} height={26} rx={13} fill="url(#ph-bar)" />
        {[4, 7, 8.5, 10].map((v) => (
          <g key={v}>
            <line x1={x(v)} x2={x(v)} y1={114} y2={152} stroke="var(--ink-2)" strokeWidth={2} />
            <text x={x(v)} y={180} textAnchor="middle" className="svg-label" style={f}>
              {v}
            </text>
          </g>
        ))}
        <text x={40} y={210} className="svg-label" style={f}>
          Acidic
        </text>
        <text x={560} y={210} textAnchor="end" className="svg-label" style={f}>
          Alkaline
        </text>
        <g style={{ transform: `translateX(${x(ph)}px)`, transition: "transform .4s" }}>
          <path d="M0,116 l-11,-18 h22Z" fill="var(--ink)" />
          <path
            d={sick ? "M0,94 q4,-34 28,-30" : "M0,94 v-58 m0,26 q-19,-4 -20,-28 m20,28 q19,-4 20,-28"}
            fill="none"
            stroke={sick ? "#a5673f" : "#5cb85c"}
            strokeWidth={7}
            strokeLinecap="round"
          />
        </g>
      </svg>
      <input
        type="range"
        min={4}
        max={10}
        step={0.5}
        value={ph}
        onChange={(e) => setPh(Number(e.target.value))}
        aria-label="pH"
        style={{ width: "100%", marginTop: 8 }}
      />
      <div className="row" style={{ marginTop: 8, gap: 8 }}>
        <button type="button" className="btn small" disabled={ph >= 10} onClick={() => setPh(Math.min(10, ph + 1))}>
          Too much fertiliser
        </button>
        <button type="button" className="btn small primary" disabled={ph <= 7} onClick={() => setPh(Math.max(7, ph - 1))}>
          Green manure + gypsum
        </button>
      </div>
    </DiagramFrame>
  );
}

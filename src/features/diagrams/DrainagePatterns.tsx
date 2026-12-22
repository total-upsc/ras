import { useState } from "react";
import { DiagramFrame, Seg, type DiagramProps } from "./Frame";

type Kind = "radial" | "centripetal" | "parallel" | "dendritic";
const INFO: Record<Kind, [string, string, string]> = {
  radial: ["Radial (centrifugal)", "Water runs OUT from a high centre, like spokes of a wheel.", "Aravalli hills"],
  centripetal: ["Centripetal", "Water runs IN to a low centre.", "Sambhar lake"],
  parallel: ["Parallel", "Rivers run side by side down one slope.", "Western Ghats"],
  dendritic: ["Dendritic", "Side streams join like the branches of a tree.", "Chambal and Banas"],
};
const KINDS = Object.keys(INFO) as Kind[];
const spokes = Array.from({ length: 8 }, (_v, i) => (i * Math.PI) / 4 + 0.2);
const ray = (a: number, r0: number, r1: number) =>
  `M${300 + Math.cos(a) * r0 * 1.5},${130 + Math.sin(a) * r0} Q${300 + Math.cos(a + 0.14) * ((r0 + r1) / 2) * 1.5},${130 + Math.sin(a + 0.14) * ((r0 + r1) / 2)} ${300 + Math.cos(a) * r1 * 1.5},${130 + Math.sin(a) * r1}`;
const PATHS: Record<Kind, string[]> = {
  radial: spokes.map((a) => ray(a, 34, 112)),
  centripetal: spokes.map((a) => ray(a, 116, 36)),
  parallel: [0, 1, 2, 3, 4, 5].map((i) => `M${90 + i * 78},40 q14,45 0,90 t0,95`),
  dendritic: [
    "M300,20 Q316,80 300,130 T304,246",
    "M170,30 Q210,70 304,92",
    "M430,24 Q400,70 309,72",
    "M110,96 Q200,110 300,140",
    "M490,86 Q400,110 299,128",
    "M130,186 Q220,170 296,190",
    "M480,170 Q400,160 297,176",
    "M200,20 Q215,40 222,66",
    "M470,150 Q440,140 420,105",
    "M150,150 Q180,140 200,117",
  ],
};
const next = (not?: Kind) => {
  const pool = KINDS.filter((k) => k !== not);
  return pool[Math.floor(Math.random() * pool.length)]!;
};

/** Four river patterns seen from above, with moving water and a guess mode. */
export default function DrainagePatterns(_: DiagramProps) {
  const [kind, setKind] = useState<Kind>("radial");
  const [guess, setGuess] = useState(false);
  const [got, setGot] = useState<Kind | null>(null);
  const [name, text, example] = INFO[kind];
  return (
    <DiagramFrame
      title="Drainage patterns"
      controls={
        <Seg<"learn" | "guess">
          label="Mode"
          value={guess ? "guess" : "learn"}
          onChange={(m) => {
            setGuess(m === "guess");
            setGot(null);
            setKind(next(kind));
          }}
          options={[
            ["learn", "Learn"],
            ["guess", "Guess"],
          ]}
        />
      }
      info={
        guess && !got ? (
          <span className="muted">Watch which way the water moves. Which pattern is it?</span>
        ) : (
          <div className="row">
            {guess && <span className={`chip ${got === kind ? "good" : "bad"}`}>{got === kind ? "Right" : `No, it is ${name}`}</span>}
            <span>
              <strong>{name}</strong> - {text} Example: <strong>{example}</strong>.
            </span>
            {guess && (
              <button
                type="button"
                className="btn small primary"
                onClick={() => {
                  setKind(next(kind));
                  setGot(null);
                }}
              >
                Next
              </button>
            )}
          </div>
        )
      }
    >
      <svg viewBox="0 0 600 260" role="img" aria-label={guess && !got ? "A drainage pattern to guess" : name} style={{ borderRadius: 10 }}>
        <rect width={600} height={260} fill="var(--land)" />
        {kind === "radial" && <path d="M262,152 L300,96 L338,152Z" fill="var(--aravalli)" stroke="var(--surface)" strokeWidth={2} />}
        {kind === "centripetal" && <ellipse cx={300} cy={130} rx={50} ry={32} fill="#2f86c7" stroke="var(--surface)" strokeWidth={2} />}
        {kind === "parallel" && <path d="M40,40 L70,14 L110,34 L160,10 L220,34 L280,12 L340,34 L400,12 L460,34 L520,12 L560,40Z" fill="var(--aravalli)" />}
        {PATHS[kind].map((d, i) => (
          <g key={kind + i} fill="none" strokeLinecap="round">
            <path d={d} stroke="#2f86c7" strokeWidth={kind === "dendritic" && i === 0 ? 11 : 7} opacity={0.45} />
            <path d={d} stroke="#8fd0f7" strokeWidth={4} strokeDasharray="12 16">
              <animate attributeName="stroke-dashoffset" from="56" to="0" dur="1.4s" repeatCount="indefinite" />
            </path>
          </g>
        ))}
      </svg>
      <div className="row" style={{ gap: 6, marginTop: 8 }}>
        {KINDS.map((k) => (
          <button
            key={k}
            type="button"
            className={`chip${guess && got && k === kind ? " good" : guess && got === k ? " bad" : ""}`}
            aria-pressed={!guess && k === kind}
            onClick={() => (guess ? !got && setGot(k) : setKind(k))}
          >
            {INFO[k][0]}
          </button>
        ))}
      </div>
    </DiagramFrame>
  );
}

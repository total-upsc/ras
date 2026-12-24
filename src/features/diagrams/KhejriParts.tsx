import { useState } from "react";
import { DiagramFrame, PickChips, usePhone, type DiagramProps } from "./Frame";

const PARTS = {
  leaves: { label: "Leaves", at: [300, 62], text: "Tiny leaves lose very little water. Called LOONG, they feed camels and goats." },
  pods: { label: "Pods", at: [392, 128], text: "SANGRI, cooked with ker. Food even in a dry year." },
  thorns: { label: "Thorns", at: [212, 128], text: "Small thorns on the branches keep many animals away." },
  shade: { label: "Shade", at: [440, 208], text: "Light shade. Bajra grows well under it, so farmers keep the tree in the field." },
  soil: { label: "Soil", at: [160, 262], text: "The roots help to add nitrogen, so the soil gets richer." },
  roots: { label: "Roots", at: [318, 350], text: "They go very DEEP and reach water that other plants cannot." },
} as const;
type Part = keyof typeof PARTS;
const KEYS = Object.keys(PARTS) as Part[];

/** The state tree: every part answers the same question, how to live without rain. */
export default function KhejriParts(_: DiagramProps) {
  const [part, setPart] = useState<Part | null>(null);
  const [seen, setSeen] = useState<Part[]>([]);
  const phone = usePhone();
  const pick = (p: Part | null) => {
    setPart(p);
    if (p && !seen.includes(p)) setSeen([...seen, p]);
  };
  const dim = (...p: Part[]) => (part && !p.includes(part) ? 0.35 : 1);
  return (
    <DiagramFrame
      title="Khejri, part by part"
      hint={`${seen.length}/${KEYS.length} seen`}
      info={
        part ? (
          <span>
            <strong>{PARTS[part].label}.</strong> {PARTS[part].text}
          </span>
        ) : (
          <span className="muted">Tap a dot on the tree or a name below.</span>
        )
      }
    >
      <svg viewBox="0 0 600 400" role="img" aria-label="Khejri tree with deep roots" style={{ maxHeight: 460 }}>
        <rect width="600" height="236" rx="12" fill="var(--sea)" opacity="0.3" />
        <rect y="232" width="600" height="132" fill="var(--thar)" opacity={dim("soil", "roots", "shade")} />
        <rect y="362" width="600" height="38" fill="#3f97d6" />
        <ellipse cx="400" cy="238" rx="120" ry="9" fill="#000" opacity={part === "shade" ? 0.6 : 0.3} />
        <g opacity={dim("roots", "soil")} stroke="#8a6038" fill="none" strokeLinecap="round">
          <path d="M300,232 C304,280 292,320 302,376" strokeWidth="10" />
          <path d="M300,250 C260,268 220,270 176,264" strokeWidth="5" />
          <path d="M300,256 C340,276 384,276 424,268" strokeWidth="5" />
          <path d="M299,300 C270,330 262,350 258,374" strokeWidth="4" />
        </g>
        <g stroke="#7a5534" fill="none" strokeLinecap="round">
          <path d="M300,234 L300,150" strokeWidth="16" />
          <path d="M300,170 L226,112 M300,164 L376,108 M300,150 L300,80" strokeWidth="8" />
        </g>
        <g fill="#5f9e52" opacity={dim("leaves")}>
          {[
            [300, 66, 74, 40],
            [222, 98, 62, 34],
            [380, 96, 64, 34],
            [262, 118, 46, 24],
            [340, 116, 46, 24],
          ].map(([x, y, rx, ry]) => (
            <ellipse key={`${x}`} cx={x} cy={y} rx={rx} ry={ry} />
          ))}
        </g>
        <g stroke="#c9b23f" strokeWidth="5" strokeLinecap="round" opacity={dim("pods")}>
          <path d="M366,120 v24 M384,122 v30 M404,118 v24 M420,108 v22" />
        </g>
        <g stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" opacity={dim("thorns")}>
          <path d="M196,124 l-8,10 M212,130 l-6,12 M230,132 l-4,12 M246,136 l-2,10" />
        </g>
        <text x="588" y="389" textAnchor="end" style={{ fontSize: phone ? 24 : 16, fontWeight: 700, fill: "#ffffff" }}>
          Water far below
        </text>
        {KEYS.map((k) => {
          const [x, y] = PARTS[k].at;
          return (
            <g key={k} className="hot" onClick={() => pick(part === k ? null : k)}>
              <circle cx={x} cy={y} r={26} fill="transparent" />
              <circle
                cx={x}
                cy={y}
                r={part === k ? 14 : 10}
                fill={seen.includes(k) ? "var(--good)" : "var(--accent)"}
                stroke="var(--surface)"
                strokeWidth={3}
              />
              <title>{PARTS[k].label}</title>
            </g>
          );
        })}
      </svg>
      <PickChips items={KEYS.map((k) => [k, PARTS[k].label])} value={part} onPick={pick} />
    </DiagramFrame>
  );
}

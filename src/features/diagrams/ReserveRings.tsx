import { useState } from "react";
import { DiagramFrame, PickChips, usePhone, type DiagramProps } from "./Frame";

const PARTS = {
  core: { label: "Core", text: "The quiet heart. It is a national park or a sanctuary. No homes, no farms." },
  buffer: { label: "Buffer", text: "The ring around it. People live and work here, but with care for the forest." },
  corridor: { label: "Corridor", text: "A green path to the next forest. Young tigers use it to find a new home and a mate." },
  zone: { label: "Eco-sensitive zone", text: "A soft cushion OUTSIDE the park. Mines and big factories are controlled. Law: Environment Act, 1986." },
} as const;
type Part = keyof typeof PARTS;
const KEYS = Object.keys(PARTS) as Part[];
const PATH = "M170,160 C240,130 300,200 370,165 C420,140 450,160 480,160";

/** A tiger reserve from above: core, buffer and the path to the next forest, which can be cut. */
export default function ReserveRings(_: DiagramProps) {
  const [part, setPart] = useState<Part | null>(null);
  const [cut, setCut] = useState(false);
  const phone = usePhone();
  const dim = (p: Part) => (part && part !== p ? 0.35 : 1);
  const pick = (p: Part | null) => setPart(p);
  return (
    <DiagramFrame
      title="Inside a tiger reserve"
      controls={
        <button
          type="button"
          className="btn small"
          onClick={() => {
            setCut(!cut);
            setPart(null);
          }}
        >
          {cut ? "Open the corridor" : "Cut the corridor"}
        </button>
      }
      info={
        cut && !part ? (
          <span>
            <strong>The path is cut by a road and farms.</strong> The tiger cannot leave. Fights grow, families mate inside, and one disease can end them all.
          </span>
        ) : part ? (
          <span>
            <strong>{PARTS[part].label}.</strong> {PARTS[part].text}
          </span>
        ) : (
          <span className="muted">The orange dot is a tiger on the way to a new home. Tap a part, or cut the corridor.</span>
        )
      }
    >
      <svg viewBox="0 0 600 320" role="img" aria-label="Tiger reserve with core, buffer and corridor" style={{ borderRadius: 12 }}>
        <rect width="600" height="320" fill="var(--thar)" opacity="0.55" />
        <circle className="hot" cx="170" cy="160" r="148" fill="#c9c46a" opacity={0.75 * dim("zone")} onClick={() => pick("zone")} />
        <path className="hot" d={PATH} fill="none" stroke="#6fae5a" strokeWidth="46" opacity={dim("corridor")} onClick={() => pick("corridor")} />
        <circle className="hot" cx="170" cy="160" r="116" fill="#7fb866" opacity={dim("buffer")} onClick={() => pick("buffer")} />
        <circle className="hot" cx="170" cy="160" r="66" fill="#1f6b45" opacity={dim("core")} onClick={() => pick("core")} />
        <circle cx="510" cy="160" r="66" fill="#1f6b45" opacity={part && part !== "core" ? 0.35 : 1} />
        {cut && (
          <g>
            <rect x="338" y="60" width="44" height="200" fill="#5b6068" />
            <path d="M360,66 V254" stroke="#ffffff" strokeWidth="4" strokeDasharray="14 12" />
          </g>
        )}
        <circle
          key={String(cut)}
          r="11"
          fill="#f08a24"
          stroke="#ffffff"
          strokeWidth="3"
          cx={cut ? 306 : undefined}
          cy={cut ? 180 : undefined}
          pointerEvents="none"
        >
          {!cut && <animateMotion dur="6s" repeatCount="indefinite" path={PATH} />}
        </circle>
        <g pointerEvents="none" textAnchor="middle" style={{ fontWeight: 700, fontSize: phone ? 24 : 17, fill: "#ffffff" }}>
          <text x="170" y="128">
            Core
          </text>
          <text x="170" y="256" style={{ fill: "#14301f" }}>
            Buffer
          </text>
          <text x="510" y="152">
            Next
          </text>
          <text x="510" y={phone ? 180 : 174}>
            forest
          </text>
        </g>
      </svg>
      <PickChips items={KEYS.map((k) => [k, PARTS[k].label])} value={part} onPick={pick} colors={["#1f6b45", "#7fb866", "#6fae5a", "#c9c46a"]} />
    </DiagramFrame>
  );
}

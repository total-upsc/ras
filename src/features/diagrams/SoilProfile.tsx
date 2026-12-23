import { useState } from "react";
import { DiagramFrame, usePhone, type DiagramProps } from "./Frame";

const LAYERS: { id: string; name: string; y: number; h: number; color: string; clue: string; note: string }[] = [
  { id: "A", name: "Top soil", y: 80, h: 56, color: "#5a3d26", clue: "Dark, with humus and roots", note: "MOST FERTILE. Erosion takes this first." },
  { id: "B", name: "Subsoil", y: 136, h: 70, color: "#9c6b3f", clue: "Gets clay and minerals washed down", note: "Less humus, more clay." },
  { id: "C", name: "Broken rock", y: 206, h: 70, color: "#c9ab7c", clue: "Loose pieces of the parent rock", note: "Rock that is still turning into soil." },
  { id: "D", name: "Bedrock", y: 276, h: 64, color: "#7d8087", clue: "Solid parent rock", note: "Decides which MINERALS the soil has." },
];

/** A cut through the ground: tap the layers, name them from a clue, or wash the top away. */
export default function SoilProfile(_: DiagramProps) {
  const phone = usePhone();
  const [sel, setSel] = useState<string | null>(null);
  const [washed, setWashed] = useState(false);
  const [quiz, setQuiz] = useState(false);
  const [ask, setAsk] = useState(0);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const chosen = LAYERS.find((l) => l.id === sel);
  const want = LAYERS[ask]!;
  const f = { fontSize: phone ? 25 : 17, strokeWidth: phone ? 6 : 4 };
  const tap = (id: string) => {
    if (!quiz) return setSel(sel === id ? null : id);
    if (sel) return;
    setSel(id);
    setScore(([r, t]) => [r + Number(id === want.id), t + 1]);
  };
  return (
    <DiagramFrame
      title="Soil layers"
      controls={
        <button
          type="button"
          className="btn small"
          onClick={() => {
            setQuiz(!quiz);
            setSel(null);
            setWashed(false);
            setAsk(Math.floor(Math.random() * 4));
            setScore([0, 0]);
          }}
        >
          {quiz ? "Explore" : "Start quiz"}
        </button>
      }
      info={
        quiz ? (
          <div className="row">
            <strong>Tap: {want.clue}</strong>
            {sel && (
              <>
                <span className={`chip ${sel === want.id ? "good" : "bad"}`}>{sel === want.id ? "Right" : `No, ${want.id}`}</span>
                <button
                  type="button"
                  className="btn small primary"
                  onClick={() => {
                    setAsk((ask + 1 + Math.floor(Math.random() * 3)) % 4);
                    setSel(null);
                  }}
                >
                  Next
                </button>
              </>
            )}
            <span className="spacer" />
            <span className="chip">
              {score[0]}/{score[1]}
            </span>
          </div>
        ) : washed ? (
          <span>
            <strong>Top soil gone.</strong> The humus went with it, so the plants die. New top soil takes hundreds of years.
          </span>
        ) : chosen ? (
          <span>
            <strong>
              {chosen.id} - {chosen.name}.
            </strong>{" "}
            {chosen.clue}. {chosen.note}
          </span>
        ) : (
          <span className="muted">Tap a layer.</span>
        )
      }
    >
      <svg viewBox="0 0 600 340" role="img" aria-label="Cut through the ground with four layers" style={{ borderRadius: 10, background: "var(--surface-2)" }}>
        {LAYERS.map((l) => {
          const gone = washed && l.id === "A";
          const on = quiz ? sel !== null && (l.id === want.id || l.id === sel) : sel === l.id;
          return (
            <g key={l.id} className="hot" onClick={() => !gone && tap(l.id)} style={{ opacity: gone ? 0 : 1, transition: "opacity 1s" }}>
              <rect y={l.y} width={600} height={l.h} fill={l.color} />
              {l.id === "C" &&
                Array.from({ length: 15 }, (_x, k) => (
                  <ellipse key={k} cx={22 + k * 40} cy={l.y + 22 + (k % 2) * 26} rx={14} ry={9} fill="#93805f" stroke="#6e5f45" strokeWidth={1.5} />
                ))}
              {l.id === "D" && <path d="M0,300 L90,292 L170,318 L290,296 L400,322 L500,298 L600,310" fill="none" stroke="#5d6068" strokeWidth={3} />}
              {on && (
                <rect
                  x={3}
                  y={l.y + 3}
                  width={594}
                  height={l.h - 6}
                  fill="none"
                  stroke={quiz ? (l.id === want.id ? "var(--good)" : "var(--bad)") : "var(--accent)"}
                  strokeWidth={6}
                />
              )}
              <text x={20} y={l.y + l.h / 2 + 7} className="svg-label" style={f}>
                {quiz && !sel ? l.id : `${l.id}  ${l.name}`}
              </text>
            </g>
          );
        })}
        <g pointerEvents="none" style={{ transform: `translateY(${washed ? 56 : 0}px)`, transition: "transform 1s" }}>
          {[330, 400, 470, 540].map((x) => (
            <g key={x} fill="none" strokeWidth={5} strokeLinecap="round" stroke={washed ? "#a5673f" : "#5cb85c"}>
              <path d={washed ? `M${x},78 q4,-24 22,-22` : `M${x},80 v-44 m0,18 q-14,-3 -15,-20 m15,20 q14,-3 15,-20`} />
              {!washed && <path d={`M${x},82 v30 m0,-16 l-10,14 m10,-14 l10,14`} strokeWidth={3} stroke="#d9c39a" />}
            </g>
          ))}
        </g>
      </svg>
      {!quiz && (
        <div className="row" style={{ marginTop: 8 }}>
          <button
            type="button"
            className="btn small primary"
            onClick={() => {
              setWashed(!washed);
              setSel(null);
            }}
          >
            {washed ? "Bring it back" : "Wash away the top soil"}
          </button>
        </div>
      )}
    </DiagramFrame>
  );
}

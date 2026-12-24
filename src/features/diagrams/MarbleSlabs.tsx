import { useState } from "react";
import { DiagramFrame, type DiagramProps } from "./Frame";
import { shuffle } from "./SortGame";

interface Slab {
  color: string;
  place: string;
  note: string;
  bg: string;
  vein: string;
}
const SLABS: Slab[] = [
  { color: "White", place: "Makrana", note: "Didwana-Kuchaman. Taj Mahal, Victoria Memorial.", bg: "#f6f5f1", vein: "#b9bcc4" },
  { color: "Black", place: "Bhainslana", note: "Jaipur side. Bhains (buffalo) is black.", bg: "#26282d", vein: "#8f949e" },
  { color: "Yellow", place: "Jaisalmer", note: "Golden fort, golden stone.", bg: "#e3b84c", vein: "#a87b1c" },
  { color: "Almond", place: "Jodhpur", note: "Badami colour.", bg: "#dcc09a", vein: "#a98556" },
  { color: "Green", place: "Rishabhdev", note: "Udaipur; also Dungarpur.", bg: "#3f7d5c", vein: "#a9d3b8" },
  { color: "Pink", place: "Babarmal", note: "Udaipur.", bg: "#e7a5b6", vein: "#b05f77" },
  {
    color: "Satrangi",
    place: "Khandra",
    note: "Pali. Seven colours.",
    bg: "linear-gradient(120deg,#c5533f,#d98a3a 18%,#e3c04c 34%,#5f9e62 50%,#3f97d6 66%,#4a63b8 82%,#9a4a9c)",
    vein: "#ffffff",
  },
];

function Face({ s, h }: { s: Slab; h: number }) {
  return (
    <span aria-hidden style={{ display: "block", height: h, borderRadius: 8, background: s.bg, border: "1px solid var(--line)", overflow: "hidden" }}>
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" style={{ width: "100%", height: "100%", display: "block" }}>
        <path
          d="M0,42 C20,30 28,52 48,34 S78,22 100,8 M18,60 C30,46 52,54 66,42 S88,44 100,34 M0,14 C14,18 26,4 40,10"
          fill="none"
          stroke={s.vein}
          strokeWidth={1.6}
          opacity={0.7}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}
const deal = (not?: Slab) => {
  const s = shuffle(SLABS.filter((x) => x !== not))[0]!;
  return { s, options: shuffle([s, ...shuffle(SLABS.filter((x) => x !== s)).slice(0, 3)]).map((x) => x.place) };
};

/** Marble slabs by colour: tap to learn the place, then guess it. */
export default function MarbleSlabs(_: DiagramProps) {
  const [quiz, setQuiz] = useState(false);
  const [sel, setSel] = useState<Slab | null>(null);
  const [ask, setAsk] = useState(() => deal());
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const flip = () => {
    setQuiz(!quiz);
    setSel(null);
    setGot(null);
    setAsk(deal());
    setScore([0, 0]);
  };
  return (
    <DiagramFrame
      title="The marble shop"
      controls={
        <button type="button" className="btn small" onClick={flip}>
          {quiz ? "Explore" : "Start quiz"}
        </button>
      }
      info={
        quiz ? (
          <div className="row">
            {got ? (
              <>
                <span className={`chip ${got === ask.s.place ? "good" : "bad"}`}>{got === ask.s.place ? "Right" : `No, ${ask.s.place}`}</span>
                <span>{ask.s.note}</span>
                <button
                  type="button"
                  className="btn small primary"
                  onClick={() => {
                    setAsk(deal(ask.s));
                    setGot(null);
                  }}
                >
                  Next
                </button>
              </>
            ) : (
              <strong>Which place sends {ask.s.color.toUpperCase()} marble?</strong>
            )}
            <span className="spacer" />
            <span className="chip">
              {score[0]}/{score[1]}
            </span>
          </div>
        ) : sel ? (
          <span>
            <strong>
              {sel.color} = {sel.place}
            </strong>{" "}
            - {sel.note}
          </span>
        ) : (
          <span className="muted">Seven colours, seven places. Tap a slab.</span>
        )
      }
    >
      {quiz ? (
        <div className="stack" style={{ gap: 12 }}>
          <Face s={ask.s} h={120} />
          <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {ask.options.map((o) => (
              <button
                key={o}
                type="button"
                className={`check-opt${got && o === ask.s.place ? " right" : got === o ? " wrong" : ""}`}
                onClick={() => {
                  if (got) return;
                  setGot(o);
                  setScore(([r, t]) => [r + Number(o === ask.s.place), t + 1]);
                }}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: 10 }}>
          {SLABS.map((s) => (
            <button
              key={s.color}
              type="button"
              aria-pressed={sel === s}
              onClick={() => setSel(sel === s ? null : s)}
              style={{
                padding: 6,
                borderRadius: 12,
                border: `2px solid ${sel === s ? "var(--accent)" : "var(--line)"}`,
                background: "var(--surface)",
                color: "var(--ink)",
                font: "inherit",
                cursor: "pointer",
              }}
            >
              <Face s={s} h={70} />
              <span style={{ display: "block", marginTop: 6, fontWeight: 700 }}>{s.color}</span>
              <span className="muted">{sel === s ? s.place : "?"}</span>
            </button>
          ))}
        </div>
      )}
    </DiagramFrame>
  );
}

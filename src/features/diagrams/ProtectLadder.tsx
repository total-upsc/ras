import { useState } from "react";
import { DiagramFrame, type DiagramProps } from "./Frame";
import { shuffle } from "./SortGame";

const STEPS = [
  {
    name: "National park",
    count: 3,
    color: "#c5533f",
    text: "Government land. No grazing, no private rights. The STRICTEST.",
    story: "A government forest. No cattle, no homes, no private rights inside.",
  },
  {
    name: "Sanctuary",
    count: 26,
    color: "#e0862f",
    text: "Safe for animals, but some old rights, such as grazing, may stay.",
    story: "Animals are safe here, but villagers may still graze cattle with permission.",
  },
  {
    name: "Conservation reserve",
    count: 40,
    color: "#4fa35a",
    text: "GOVERNMENT land near a park, or joining two. People help to manage it.",
    story: "A government grass field that joins two forests. Local people help to run it.",
  },
  {
    name: "Community reserve",
    count: 0,
    color: "#3f86d6",
    text: "PRIVATE or VILLAGE land given by the people. None in Rajasthan yet.",
    story: "A village gives its own land for birds and stays the owner.",
  },
] as const;

/** Four kinds of protected area as steps, then four short stories to place. */
export default function ProtectLadder(_: DiagramProps) {
  const [at, setAt] = useState<number | null>(null);
  const [deck, setDeck] = useState<number[] | null>(null);
  const [got, setGot] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const quiz = deck !== null;
  const ask = deck?.[0];
  const start = () => {
    setDeck(shuffle([0, 1, 2, 3]));
    setGot(null);
    setScore(0);
  };
  const tap = (i: number) => {
    if (!quiz) return setAt(at === i ? null : i);
    if (ask === undefined || got !== null) return;
    setGot(i);
    if (i === ask) setScore(score + 1);
  };
  return (
    <DiagramFrame
      title="The protection ladder"
      controls={
        <button type="button" className="btn small" onClick={() => (quiz ? setDeck(null) : start())}>
          {quiz ? "Explore" : "Start quiz"}
        </button>
      }
      info={
        !quiz ? (
          at === null ? (
            <span className="muted">Tap a step. The top step has the hardest rules.</span>
          ) : (
            <span>
              <strong>{STEPS[at]!.name}.</strong> {STEPS[at]!.text}
            </span>
          )
        ) : ask === undefined ? (
          <div className="row">
            <strong>{score} of 4 right.</strong>
            <button type="button" className="btn small primary" onClick={start}>
              Play again
            </button>
          </div>
        ) : (
          <div className="stack" style={{ gap: 8 }}>
            <div>
              <strong>{STEPS[ask]!.story}</strong>
            </div>
            {got === null ? (
              <div className="muted">Tap the right step.</div>
            ) : (
              <div className="row">
                <span className={`chip ${got === ask ? "good" : "bad"}`}>{got === ask ? "Right" : `No, ${STEPS[ask]!.name}`}</span>
                <button
                  type="button"
                  className="btn small primary"
                  onClick={() => {
                    setDeck(deck!.slice(1));
                    setGot(null);
                  }}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )
      }
    >
      <div className="stack" style={{ gap: 6 }}>
        {STEPS.map((s, i) => (
          <button
            key={s.name}
            type="button"
            aria-pressed={!quiz && at === i}
            onClick={() => tap(i)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              marginLeft: `${i * 7}%`,
              width: `${100 - i * 7}%`,
              padding: "12px 14px",
              borderRadius: 10,
              border: `2px solid ${(quiz ? got !== null && (i === ask || i === got) : at === i) ? "var(--ink)" : "transparent"}`,
              background: "var(--surface-2)",
              boxShadow: `inset 6px 0 0 ${s.color}`,
              color: "inherit",
              font: "inherit",
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            <strong>{s.name}</strong>
            {!quiz && <span style={{ fontSize: 20, fontWeight: 800 }}>{s.count}</span>}
          </button>
        ))}
      </div>
    </DiagramFrame>
  );
}

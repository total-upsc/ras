import { useState } from "react";
import { DiagramFrame, Seg, type DiagramProps } from "./Frame";

const FOREST = "#1f7a45";
const TREE = "#8fbf5a";
const GOAL = "#e0a63a";
type View = "now" | "paper" | "state" | "nation" | "hills";
const VIEWS: Record<View, { label: string; goal: number; text: string }> = {
  now: { label: "Now", goal: 0, text: "Almost 5 squares are forest cover (4.84%). About 3 more are trees outside forests (3.16%). Together 8." },
  paper: { label: "On paper", goal: 10, text: "Recorded forest: almost 10 squares (9.64%). Half of that land is not really green." },
  state: { label: "State goal", goal: 20, text: "Rajasthan wants 20 green squares. We have 8, so 12 are missing." },
  nation: { label: "Nation goal", goal: 33, text: "The National Forest Policy of 1988 wants 33 squares." },
  hills: { label: "Hills goal", goal: 60, text: "In the hills the goal is 60 squares. In the plains it is 20." },
};

/** 100 squares: guess the green ones, then compare with the targets. */
export default function ForestGrid(_: DiagramProps) {
  const [guess, setGuess] = useState(0);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<View>("now");
  const { goal, text } = VIEWS[view];
  const fill = (i: number) => {
    if (!open) return i < guess ? TREE : "var(--surface-2)";
    if (i < 5) return FOREST;
    if (i < 8 && view !== "paper") return TREE;
    return i < goal ? GOAL : "var(--surface-2)";
  };
  return (
    <DiagramFrame
      title="100 squares of Rajasthan"
      controls={
        open && (
          <button
            type="button"
            className="btn small"
            onClick={() => {
              setOpen(false);
              setGuess(0);
              setView("now");
            }}
          >
            Guess again
          </button>
        )
      }
      info={
        open ? (
          <span>
            {view === "now" && <strong>You said {guess}. </strong>}
            {text}
          </span>
        ) : (
          <div className="row">
            <span>{guess ? `Your guess: ${guess} green.` : "Tap a square: how many of the 100 are green?"}</span>
            <button type="button" className="btn small primary" disabled={!guess} onClick={() => setOpen(true)}>
              Check
            </button>
          </div>
        )
      }
    >
      {open && (
        <div className="row" style={{ marginBottom: 10 }}>
          <Seg<View> label="Compare" value={view} onChange={setView} options={(Object.keys(VIEWS) as View[]).map((v) => [v, VIEWS[v].label])} />
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 4, maxWidth: 380, margin: "0 auto" }}>
        {Array.from({ length: 100 }, (_x, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${i + 1} squares`}
            disabled={open}
            onClick={() => setGuess(i + 1)}
            style={{
              aspectRatio: "1",
              minWidth: 0,
              padding: 0,
              border: "1px solid var(--line)",
              borderRadius: 5,
              background: fill(i),
              cursor: open ? "default" : "pointer",
            }}
          />
        ))}
      </div>
      {open && (
        <div className="row" style={{ gap: 12, marginTop: 10, fontSize: 14 }}>
          {(
            [
              [FOREST, "Forest cover"],
              ...(view === "paper" ? [] : [[TREE, "Trees outside"]]),
              ...(goal ? [[GOAL, view === "paper" ? "Only on paper" : "Still missing"]] : []),
            ] as [string, string][]
          ).map(([color, name]) => (
            <span key={name}>
              <span aria-hidden style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, background: color, marginRight: 6 }} />
              {name}
            </span>
          ))}
        </div>
      )}
    </DiagramFrame>
  );
}

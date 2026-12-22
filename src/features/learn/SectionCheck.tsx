import { useMemo, useState } from "react";
import type { Section } from "@/domain/types";
import { drillFromSection, drillRound, type DrillItem } from "./drill";

/** "Check yourself": five instant questions made from this section's own tables. */
export function SectionCheck({ section }: { section: Section }) {
  const available = useMemo(() => drillFromSection(section).length >= 3, [section]);
  const [round, setRound] = useState<DrillItem[] | null>(null);
  const [at, setAt] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [right, setRight] = useState(0);

  if (!available) return null;

  const start = () => {
    setRound(drillRound(section));
    setAt(0);
    setChosen(null);
    setRight(0);
  };

  if (!round)
    return (
      <button type="button" className="btn" onClick={start}>
        Check yourself
      </button>
    );

  const q = round[at];
  if (!q)
    return (
      <div className="check row">
        <strong>
          {right} / {round.length} right
        </strong>
        <span className="muted">{right === round.length ? "Solid. Mark it learned." : "Look at the table once more, then try again."}</span>
        <span className="spacer" />
        <button type="button" className="btn small" onClick={start}>
          New round
        </button>
        <button type="button" className="btn small" onClick={() => setRound(null)}>
          Close
        </button>
      </div>
    );

  return (
    <div className="check stack" style={{ gap: 10 }}>
      <div className="row">
        <strong>{q.prompt}</strong>
        <span className="spacer" />
        <span className="faint">
          {at + 1} / {round.length}
        </span>
      </div>
      <div className="grid grid-2">
        {q.options.map((o) => {
          const state = chosen === null ? "" : o === q.answer ? " right" : o === chosen ? " wrong" : "";
          return (
            <button
              key={o}
              type="button"
              className={`check-opt${state}`}
              disabled={chosen !== null}
              onClick={() => {
                setChosen(o);
                if (o === q.answer) setRight((n) => n + 1);
              }}
            >
              {state === " right" ? "✓ " : state === " wrong" ? "✗ " : ""}
              {o}
            </button>
          );
        })}
      </div>
      {chosen !== null && (
        <div className="row">
          <span className="spacer" />
          <button
            type="button"
            className="btn small primary"
            onClick={() => {
              setAt((n) => n + 1);
              setChosen(null);
            }}
          >
            {at + 1 === round.length ? "See score" : "Next"}
          </button>
        </div>
      )}
    </div>
  );
}

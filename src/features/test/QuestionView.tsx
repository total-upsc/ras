import type { Choice, Question } from "@/domain/types";
import { Diagram } from "@/features/diagrams/registry";

export const LETTERS = ["A", "B", "C", "D"] as const;

const KIND_LABEL: Record<Question["kind"], string> = {
  direct: "Direct",
  statements: "Statements",
  "how-many": "How many",
  assertion: "Assertion-Reason",
  match: "Match the lists",
  order: "Arrange in order",
  not: "NOT / incorrect",
  odd: "Odd one out",
  figure: "Count the figure",
  map: "Map & direction",
  applied: "Applied",
};

/** Stem + statements / lists, exactly as the paper would print them. */
export function QuestionBody({ q, number }: { q: Question; number?: number }) {
  const [assertion, reason] = q.kind === "assertion" ? q.stem.split("\n") : [];
  return (
    <div className="stack" style={{ gap: 10 }}>
      <div className="row">
        {number !== undefined && <span className="chip">Q{number}</span>}
        <span className="chip">{KIND_LABEL[q.kind]}</span>
        {q.source === "pyq-theme" && <span className="chip warn">Past-paper theme</span>}
        <span className="faint">
          {"●".repeat(q.difficulty)}
          {"○".repeat(3 - q.difficulty)}
        </span>
      </div>
      {q.kind === "assertion" ? (
        <div className="stack" style={{ gap: 6 }}>
          <div style={{ fontWeight: 600 }}>{assertion}</div>
          <div style={{ fontWeight: 600 }}>{reason}</div>
        </div>
      ) : (
        <div style={{ fontWeight: 600, fontSize: "1.06rem" }}>{q.stem}</div>
      )}
      {q.picture && <Diagram id={q.picture.diagram} props={q.picture.props} />}
      {q.statements && (
        <ol style={{ margin: 0, paddingLeft: 24 }}>
          {q.statements.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      )}
      {q.list && (
        <div className="table-wrap">
          <table className="data" style={{ maxWidth: 560 }}>
            <thead>
              <tr>
                <th>{q.list.leftTitle ?? "List-I"}</th>
                <th>{q.list.rightTitle ?? "List-II"}</th>
              </tr>
            </thead>
            <tbody>
              {q.list.left.map((l, i) => (
                <tr key={l}>
                  <td>{l}</td>
                  <td>{q.list!.right[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export type OptionState = "idle" | "chosen" | "right" | "wrong" | "missed";

export function Options(p: { q: Question; chosen: Choice; reveal: boolean; onChoose?: (c: Choice) => void; showSkip?: boolean }) {
  const stateOf = (i: number): OptionState => {
    if (!p.reveal) return p.chosen === i ? "chosen" : "idle";
    if (i === p.q.answer) return p.chosen === i ? "right" : "missed";
    return p.chosen === i ? "wrong" : "idle";
  };
  return (
    <div className="options" role="radiogroup">
      {p.q.options.map((text, i) => {
        const st = stateOf(i);
        return (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={p.chosen === i}
            className={`option ${st}`}
            disabled={!p.onChoose}
            onClick={() => p.onChoose?.(i as Choice)}
          >
            <span className="option-letter">{LETTERS[i]}</span>
            <span>{text}</span>
            {st === "right" && <span className="option-tag">✓ your answer</span>}
            {st === "missed" && <span className="option-tag">✓ correct</span>}
            {st === "wrong" && <span className="option-tag">✗ your answer</span>}
          </button>
        );
      })}
      {p.showSkip && p.onChoose && (
        <button type="button" className={`option skip ${p.chosen === null ? "" : ""}`} onClick={() => p.onChoose?.(null)}>
          <span className="option-letter">E</span>
          <span>Leave it (no negative mark)</span>
        </button>
      )}
    </div>
  );
}

/** Why the answer is right, why each other option is wrong, and the picture. */
export function Explanation({ q, chosen }: { q: Question; chosen: Choice }) {
  const correct = chosen === q.answer;
  const left = chosen === null;
  return (
    <div className="stack explain">
      <div className="row">
        <span className={`chip ${left ? "warn" : correct ? "good" : "bad"}`}>{left ? "Left" : correct ? "Correct" : "Wrong"}</span>
        <strong>Answer: {LETTERS[q.answer]}</strong>
      </div>
      <p style={{ margin: 0 }}>{q.explanation}</p>
      <ul className="option-notes">
        {q.optionNotes.map((n, i) => (
          <li key={i} className={i === q.answer ? "right" : chosen === i ? "wrong" : ""}>
            <span className="option-letter small">{LETTERS[i]}</span>
            <span>
              {i === q.answer ? <strong>Why it is right: </strong> : chosen === i ? <strong>Why your choice is wrong: </strong> : null}
              {i === q.answer ? n.replace(/^Correct\.?\s*(-\s*)?/, "") || q.explanation : n}
            </span>
          </li>
        ))}
      </ul>
      {q.figure && (
        <div>
          <div className="eyebrow" style={{ marginBottom: 4 }}>
            {correct ? "Picture" : "See it"}
          </div>
          <Diagram id={q.figure.diagram} props={q.figure.props} />
          {q.figure.caption && <p className="faint">{q.figure.caption}</p>}
        </div>
      )}
    </div>
  );
}

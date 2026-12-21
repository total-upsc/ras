import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { QUESTIONS } from "@/content";
import { formatTime, isCorrect, score } from "@/domain/scoring";
import { Explanation, Options, QuestionBody } from "@/features/test/QuestionView";
import { startTest } from "@/features/test/session";
import { useStore } from "@/sync/store";

type Filter = "wrong" | "all" | "left" | "right";

export default function AttemptReview() {
  const { attemptId } = useParams();
  const attempts = useStore((s) => s.attempts);
  const navigate = useNavigate();
  const a = attempts.find((x) => x.id === attemptId);
  const [filter, setFilter] = useState<Filter>("wrong");
  if (!a) return <Navigate to="/results" replace />;

  const sc = score(a.responses);
  const shown = a.responses.filter((r) =>
    filter === "all" ? true : filter === "left" ? r.chosen === null : filter === "right" ? isCorrect(r) : r.chosen !== null && !isCorrect(r),
  );
  const mistakes = a.responses.filter((r) => !isCorrect(r)).map((r) => r.questionId);

  const retry = () => {
    if (
      startTest(
        { chapterIds: a.chapterIds, mode: "practice", count: "all", skills: [], focus: "all", questionIds: mistakes, title: `Retry: ${a.title}` },
        attempts,
      )
    )
      navigate("/test/run");
  };

  return (
    <div className="stack">
      <Link to="/results" className="faint" style={{ textDecoration: "none" }}>
        ← All results
      </Link>
      <div className="card stack">
        <div className="row">
          <div>
            <div className="eyebrow">{new Date(a.finishedAt).toLocaleString()}</div>
            <h1 style={{ margin: 0 }}>{a.title}</h1>
          </div>
          <span className="spacer" />
          {mistakes.length > 0 && (
            <button type="button" className="btn primary" onClick={retry}>
              Practise the {mistakes.length} I missed
            </button>
          )}
        </div>
        <div className="grid grid-3">
          <div className="stat">
            <b>
              {sc.marks.toFixed(2)} / {sc.total}
            </b>
            <span>marks (−⅓ per wrong) · {sc.percent.toFixed(0)}%</span>
          </div>
          <div className="stat">
            <b>
              <span style={{ color: "var(--good)" }}>{sc.correct}</span> · <span style={{ color: "var(--bad)" }}>{sc.wrong}</span> · {sc.left}
            </b>
            <span>right · wrong · left</span>
          </div>
          <div className="stat">
            <b>{sc.accuracy.toFixed(0)}%</b>
            <span>accuracy of attempted · {formatTime(sc.timeMs)}</span>
          </div>
        </div>
        {sc.wrong > 0 && (
          <p className="faint" style={{ margin: 0 }}>
            The {sc.wrong} wrong answer(s) cost you {(sc.wrong / 3).toFixed(2)} marks. Leaving a question you are unsure of between two options is usually worse
            than guessing; leaving one you have no idea about is better.
          </p>
        )}
      </div>

      <div className="row">
        {(
          [
            ["wrong", `Wrong (${sc.wrong})`],
            ["left", `Left (${sc.left})`],
            ["right", `Right (${sc.correct})`],
            ["all", `All (${sc.total})`],
          ] as const
        ).map(([f, label]) => (
          <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {label}
          </button>
        ))}
      </div>

      {shown.length === 0 && <p className="faint">Nothing here.</p>}
      {shown.map((r) => {
        const q = QUESTIONS.get(r.questionId);
        if (!q) return null;
        const n = a.responses.indexOf(r) + 1;
        // grade with the key saved at attempt time, explain with today's content
        return (
          <article key={r.questionId} className="card stack">
            <QuestionBody q={q} number={n} />
            <Options q={{ ...q, answer: r.answer }} chosen={r.chosen} reveal />
            <Explanation q={{ ...q, answer: r.answer }} chosen={r.chosen} />
            <div className="faint">Time on this question: {formatTime(r.timeMs)}</div>
          </article>
        );
      })}
    </div>
  );
}

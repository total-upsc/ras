import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { SUBJECTS, unslug } from "@/content";
import type { Skill } from "@/domain/types";
import { SKILL_LABEL } from "@/domain/scoring";
import { useStore } from "@/sync/store";
import { poolFor, SECONDS_PER_QUESTION, session, startTest, useSession, type Focus, type Mode, type TestOptions } from "./session";

const COUNTS = [10, 25, 50, "all"] as const;

export default function TestHome() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const attempts = useStore((s) => s.attempts);
  const active = useSession();
  const first = SUBJECTS[0]?.chapters[0]?.id ?? "";
  const [chapterIds, setChapterIds] = useState<string[]>([params.get("chapter") ? unslug(params.get("chapter")!) : first]);
  const [mode, setMode] = useState<Mode>("exam");
  const [count, setCount] = useState<(typeof COUNTS)[number]>(25);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [focus, setFocus] = useState<Focus>("all");

  const opts: TestOptions = { chapterIds, mode, count, skills, focus };
  const pool = useMemo(() => poolFor(opts, attempts), [chapterIds, skills, focus, attempts]); // eslint-disable-line react-hooks/exhaustive-deps
  const n = count === "all" ? pool.length : Math.min(count, pool.length);

  const toggle = <T,>(list: T[], x: T) => (list.includes(x) ? list.filter((y) => y !== x) : [...list, x]);

  const begin = (o: TestOptions) => {
    if (active && !confirm("You have a test in progress. Throw it away and start a new one?")) return;
    if (startTest(o, attempts)) navigate("/test/run");
  };
  const start = () => begin(opts);
  const startPaper = (title: string, questionIds: string[]) =>
    begin({ chapterIds: [], mode: "exam", count: "all", skills: [], focus: "all", questionIds, title });

  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Test series</div>
        <h1>RPSC Prelims-level tests</h1>
        <p className="muted">
          +1 for right, −⅓ for wrong, 0 for leaving it (option E). Exam mode is timed at the real Prelims pace: {SECONDS_PER_QUESTION} s a question.
        </p>
      </div>

      {active && (
        <div className="card row" style={{ background: "var(--warn-soft)", borderColor: "transparent" }}>
          <div>
            <strong>Test in progress:</strong> {active.title} · {Object.keys(active.answers).length}/{active.questionIds.length} answered
          </div>
          <span className="spacer" />
          <button type="button" className="btn small" onClick={() => confirm("Discard this test?") && session.set(null)}>
            Discard
          </button>
          <Link to="/test/run" className="btn small primary">
            Resume
          </Link>
        </div>
      )}

      {SUBJECTS.some((s) => s.mocks) && (
        <section className="card stack">
          <h3>Ready papers</h3>
          <p className="muted" style={{ margin: 0 }}>
            Tap a subject to see its papers.
          </p>
          {SUBJECTS.filter((s) => s.mocks?.length).map((s) => (
            <details key={s.id} className="paper-group">
              <summary>
                <strong>{s.title}</strong> <span className="faint">{s.mocks!.length} papers</span>
              </summary>
              <div className="stack" style={{ marginTop: 12 }}>
                {s.mocks!.map((m) => (
                  <div key={m.id} className="row">
                    <div>
                      <strong>{m.title}</strong>
                      <div className="faint">
                        {m.questionIds.length} questions · {Math.ceil((m.questionIds.length * SECONDS_PER_QUESTION) / 60)} min · {m.note}
                      </div>
                    </div>
                    <span className="spacer" />
                    <button type="button" className="btn small primary" onClick={() => startPaper(`${s.short}: ${m.title}`, m.questionIds)}>
                      Start
                    </button>
                  </div>
                ))}
              </div>
            </details>
          ))}
        </section>
      )}

      <section className="card stack">
        <h3>1 · Chapters</h3>
        {SUBJECTS.map((s) => (
          <div key={s.id} className="row">
            <span className="faint" style={{ width: 150 }}>
              {s.title}
            </span>
            {s.chapters.map((c) => (
              <button key={c.id} type="button" className="chip" aria-pressed={chapterIds.includes(c.id)} onClick={() => setChapterIds((l) => toggle(l, c.id))}>
                Ch {c.number} · {c.title} ({c.questions.length})
              </button>
            ))}
          </div>
        ))}

        <h3>2 · Mode</h3>
        <div className="grid grid-2">
          {(
            [
              ["exam", "Exam", "Timed. No hints. Answers and explanations at the end - trains speed and nerve."],
              ["practice", "Practice", "Untimed. After each answer you see why each option is right or wrong, with the picture."],
            ] as const
          ).map(([m, title, text]) => (
            <button
              key={m}
              type="button"
              className="card"
              onClick={() => setMode(m)}
              style={{ textAlign: "left", cursor: "pointer", borderColor: mode === m ? "var(--accent)" : undefined, borderWidth: mode === m ? 2 : 1 }}
            >
              <strong>{title}</strong>
              <div className="faint">{text}</div>
            </button>
          ))}
        </div>

        <h3>3 · Questions</h3>
        <div className="row">
          {COUNTS.map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={count === c} onClick={() => setCount(c)}>
              {c === "all" ? "All" : c}
            </button>
          ))}
          <span className="faint">·</span>
          {(
            [
              ["all", "Any"],
              ["unseen", "Not yet tried"],
              ["mistakes", "My mistakes"],
            ] as const
          ).map(([f, label]) => (
            <button key={f} type="button" className="chip" aria-pressed={focus === f} onClick={() => setFocus(f)}>
              {label}
            </button>
          ))}
        </div>
        <div className="row">
          <span className="faint">Thinking type:</span>
          {(Object.keys(SKILL_LABEL) as Skill[]).map((s) => (
            <button key={s} type="button" className="chip" aria-pressed={skills.includes(s)} onClick={() => setSkills((l) => toggle(l, s))}>
              {SKILL_LABEL[s]}
            </button>
          ))}
          {skills.length > 0 && (
            <button type="button" className="btn small" onClick={() => setSkills([])}>
              All types
            </button>
          )}
        </div>

        <div className="row" style={{ borderTop: "1px solid var(--line)", paddingTop: 14 }}>
          <div>
            <strong>{n} questions</strong>
            <span className="faint"> · {mode === "exam" ? `${Math.ceil((n * SECONDS_PER_QUESTION) / 60)} min` : "untimed"}</span>
            {pool.length === 0 && <div className="faint">Nothing matches - change the filters.</div>}
          </div>
          <span className="spacer" />
          <button type="button" className="btn primary" disabled={n === 0 || chapterIds.length === 0} onClick={start}>
            Start test
          </button>
        </div>
      </section>
    </div>
  );
}

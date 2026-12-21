import { useCallback, useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { QUESTIONS } from "@/content";
import type { Choice } from "@/domain/types";
import { saveAttempt, store } from "@/sync/store";
import { Explanation, Options, QuestionBody } from "./QuestionView";
import { session, toAttempt, useSession } from "./session";

const fmt = (ms: number) => {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

export default function TestRunner() {
  const s = useSession();
  const navigate = useNavigate();
  const [now, setNow] = useState(Date.now());
  const shownAt = useRef(Date.now());

  // add the time spent on the current question before moving away from it
  const charge = useCallback(() => {
    const cur = session.get();
    if (!cur) return;
    const id = cur.questionIds[cur.current]!;
    const spent = Date.now() - shownAt.current;
    shownAt.current = Date.now();
    session.update((x) => ({ ...x, timeMs: { ...x.timeMs, [id]: (x.timeMs[id] ?? 0) + spent } }));
  }, []);

  const finish = useCallback(() => {
    charge();
    const cur = session.get();
    if (!cur) return;
    const attempt = toAttempt(cur, store.get().device);
    saveAttempt(attempt);
    session.set(null);
    navigate(`/results/${attempt.id}`, { replace: true });
  }, [charge, navigate]);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const remaining = s?.limitMs ? new Date(s.startedAt).getTime() + s.limitMs - now : null;
  useEffect(() => {
    if (remaining !== null && remaining <= 0) finish();
  }, [remaining, finish]);

  // keyboard: 1-4 / a-d choose, e leave, arrows move
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      const k = e.key.toLowerCase();
      const idx = "abcd".indexOf(k) >= 0 ? "abcd".indexOf(k) : "1234".indexOf(k);
      if (idx >= 0) choose(idx as Choice);
      if (k === "e") choose(null);
      if (k === "arrowright") go(1);
      if (k === "arrowleft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!s) return <Navigate to="/test" replace />;
  const qid = s.questionIds[s.current]!;
  const q = QUESTIONS.get(qid)!;
  const chosen = qid in s.answers ? s.answers[qid]! : null;
  const revealed = s.mode === "practice" && !!s.revealed[qid];
  const answered = Object.keys(s.answers).filter((k) => s.answers[k] !== null).length;
  const last = s.current === s.questionIds.length - 1;

  function choose(c: Choice) {
    if (!s || revealed) return;
    session.update((x) => ({ ...x, answers: { ...x.answers, [qid]: c } }));
  }
  function go(d: number) {
    if (!s) return;
    const n = Math.max(0, Math.min(s.questionIds.length - 1, s.current + d));
    if (n === s.current) return;
    charge();
    session.update((x) => ({ ...x, current: n }));
    window.scrollTo({ top: 0 });
  }
  function jump(n: number) {
    charge();
    session.update((x) => ({ ...x, current: n }));
  }
  const check = () => session.update((x) => ({ ...x, revealed: { ...x.revealed, [qid]: true }, answers: { ...x.answers, [qid]: x.answers[qid] ?? null } }));
  const toggleMark = () => session.update((x) => ({ ...x, marked: x.marked.includes(qid) ? x.marked.filter((m) => m !== qid) : [...x.marked, qid] }));
  const submit = () => {
    const left = s.questionIds.length - answered;
    if (confirm(left ? `${left} question(s) left blank (0 marks each). Submit now?` : "Submit the test?")) finish();
  };

  const paletteClass = (id: string, i: number) => {
    const cls = [];
    if (i === s.current) cls.push("current");
    if (s.mode === "practice" && s.revealed[id]) cls.push(s.answers[id] === QUESTIONS.get(id)!.answer ? "ok" : "bad");
    else if (s.answers[id] !== undefined && s.answers[id] !== null) cls.push("answered");
    if (s.marked.includes(id)) cls.push("marked");
    return cls.join(" ");
  };

  return (
    <div className="runner">
      <div className="stack">
        <div className="card stack">
          <QuestionBody q={q} number={s.current + 1} />
          <Options q={q} chosen={chosen} reveal={revealed} onChoose={revealed ? undefined : choose} showSkip={s.mode === "exam"} />
          {revealed && <Explanation q={q} chosen={chosen} />}
        </div>
        <div className="row">
          <button type="button" className="btn" onClick={() => go(-1)} disabled={s.current === 0}>
            ← Previous
          </button>
          {s.mode === "exam" && (
            <button type="button" className="btn" onClick={toggleMark}>
              {s.marked.includes(qid) ? "Unmark" : "Mark for review"}
            </button>
          )}
          <span className="spacer" />
          {s.mode === "practice" && !revealed ? (
            <button type="button" className="btn primary" onClick={check} disabled={!(qid in s.answers)}>
              Check answer
            </button>
          ) : last ? (
            <button type="button" className="btn primary" onClick={submit}>
              Finish & see result
            </button>
          ) : (
            <button type="button" className="btn primary" onClick={() => go(1)}>
              Next →
            </button>
          )}
        </div>
        <p className="faint">Keys: A-D or 1-4 to choose{s.mode === "exam" ? ", E to leave" : ""}, ← → to move.</p>
      </div>

      <aside className="runner-side card stack">
        <div className="faint">{s.title}</div>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div className="stat">
            <b>
              {answered}/{s.questionIds.length}
            </b>
            <span>answered</span>
          </div>
          {remaining !== null ? (
            <div className="stat" style={{ textAlign: "right" }}>
              <b style={{ color: remaining < 60_000 ? "var(--bad)" : undefined }}>{fmt(remaining)}</b>
              <span>time left</span>
            </div>
          ) : (
            <div className="stat" style={{ textAlign: "right" }}>
              <b>{fmt(now - new Date(s.startedAt).getTime())}</b>
              <span>elapsed</span>
            </div>
          )}
        </div>
        <div className="palette">
          {s.questionIds.map((id, i) => (
            <button key={id} type="button" className={paletteClass(id, i)} onClick={() => jump(i)} aria-label={`Question ${i + 1}`}>
              {i + 1}
            </button>
          ))}
        </div>
        <button type="button" className="btn" onClick={submit}>
          Submit test
        </button>
      </aside>
    </div>
  );
}

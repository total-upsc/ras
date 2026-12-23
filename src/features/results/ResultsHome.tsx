import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ALL_CHAPTERS, CHAPTER_OF_QUESTION, QUESTIONS, subjectOf } from "@/content";
import type { Skill } from "@/domain/types";
import { breakdown, formatTime, latestByQuestion, score, SKILL_LABEL } from "@/domain/scoring";
import { startTest } from "@/features/test/session";
import { syncNow, useStore } from "@/sync/store";

export default function ResultsHome() {
  const attempts = useStore((s) => s.attempts);
  const sync = useStore((s) => s.sync);
  const github = useStore((s) => s.github);
  const navigate = useNavigate();

  const sorted = useMemo(() => [...attempts].sort((a, b) => b.finishedAt.localeCompare(a.finishedAt)), [attempts]);
  const latest = useMemo(() => latestByQuestion(attempts), [attempts]);
  const bySkill = useMemo(
    () =>
      breakdown(
        attempts,
        QUESTIONS,
        (q) => q.skill,
        (k) => SKILL_LABEL[k as Skill],
      ),
    [attempts],
  );
  const byConcept = useMemo(
    () =>
      breakdown(
        attempts,
        QUESTIONS,
        (q) => `${CHAPTER_OF_QUESTION.get(q.id)!.id}|${q.concept}`,
        (k) => {
          const [cid, concept] = k.split("|") as [string, string];
          const ch = ALL_CHAPTERS.find((c) => c.id === cid);
          return `${ch?.concepts[concept] ?? concept} (${subjectOf(cid)?.short ?? ""} Ch ${ch?.number ?? "?"})`;
        },
      ),
    [attempts],
  );

  const totalQ = QUESTIONS.size;
  const seen = latest.size;
  const nowRight = [...latest.values()].filter((r) => r.chosen === r.answer).length;
  const wrongNow = [...latest.entries()].filter(([, r]) => r.chosen !== r.answer).map(([id]) => id);
  const all = score(attempts.flatMap((a) => a.responses));

  const retry = () => {
    if (startTest({ chapterIds: [], mode: "practice", count: "all", skills: [], focus: "all", questionIds: wrongNow, title: "Retry: my mistakes" }, attempts))
      navigate("/test/run");
  };

  if (!attempts.length)
    return (
      <div className="stack">
        <div className="eyebrow">Results</div>
        <h1>No tests yet</h1>
        <p className="muted">Take a test and your score, weak areas and every wrong answer show up here - on every device you connect.</p>
        <div className="row">
          <Link to="/test" className="btn primary">
            Take a test
          </Link>
          {!github && (
            <Link to="/settings" className="btn">
              Set up sync
            </Link>
          )}
        </div>
      </div>
    );

  const trend = [...sorted].reverse().slice(-12);

  return (
    <div className="stack">
      <div className="row">
        <div>
          <div className="eyebrow">Results</div>
          <h1>Your progress</h1>
        </div>
        <span className="spacer" />
        {github ? (
          <button type="button" className="btn small" onClick={() => void syncNow()} disabled={sync.status === "syncing"}>
            {sync.status === "syncing" ? "Syncing…" : "Sync now"}
          </button>
        ) : (
          <Link to="/settings" className="btn small">
            Sync across devices
          </Link>
        )}
      </div>

      <div className="grid grid-3">
        <Stat big={`${seen}/${totalQ}`} label="questions seen" />
        <Stat big={`${nowRight}`} label="right on the last try" tone="good" />
        <Stat big={`${all.accuracy.toFixed(0)}%`} label="accuracy (all attempts)" />
        <Stat big={`${attempts.length}`} label="tests taken" />
      </div>

      <section className="card stack">
        <h3>Score trend (marks %, last {trend.length})</h3>
        <Trend
          points={trend.map((a) => score(a.responses).percent)}
          labels={trend.map((a) => new Date(a.finishedAt).toLocaleDateString(undefined, { day: "numeric", month: "short" }))}
        />
      </section>

      <div className="grid grid-2">
        <section className="card stack">
          <h3>By thinking type</h3>
          <Buckets items={bySkill} />
        </section>
        <section className="card stack">
          <div className="row">
            <h3 style={{ margin: 0 }}>Weak areas first</h3>
            <span className="spacer" />
            {wrongNow.length > 0 && (
              <button type="button" className="btn small primary" onClick={retry}>
                Retry {wrongNow.length} missed
              </button>
            )}
          </div>
          <Buckets items={byConcept.slice(0, 8)} />
        </section>
      </div>

      <section className="card stack">
        <h3>All tests</h3>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>When</th>
                <th>Test</th>
                <th>Score</th>
                <th>Right / wrong / left</th>
                <th>Time</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {sorted.map((a) => {
                const sc = score(a.responses);
                return (
                  <tr key={a.id}>
                    <td className="faint">
                      {new Date(a.finishedAt).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                      <div>{a.device}</div>
                    </td>
                    <td>{a.title}</td>
                    <td>
                      <strong>{sc.marks.toFixed(2)}</strong>/{sc.total} <span className="faint">({sc.percent.toFixed(0)}%)</span>
                    </td>
                    <td>
                      <span style={{ color: "var(--good)" }}>{sc.correct}</span> / <span style={{ color: "var(--bad)" }}>{sc.wrong}</span> / {sc.left}
                    </td>
                    <td>{formatTime(sc.timeMs)}</td>
                    <td>
                      <Link to={`/results/${a.id}`} className="btn small">
                        Review
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Stat({ big, label, tone }: { big: string; label: string; tone?: "good" }) {
  return (
    <div className="card stat">
      <b style={tone ? { color: `var(--${tone})` } : undefined}>{big}</b>
      <span>{label}</span>
    </div>
  );
}

function Buckets({ items }: { items: ReturnType<typeof breakdown> }) {
  if (!items.length) return <p className="faint">No data yet.</p>;
  return (
    <div className="stack" style={{ gap: 10 }}>
      {items.map((b) => (
        <div key={b.key}>
          <div className="row" style={{ fontSize: "0.92rem" }}>
            <span>{b.label}</span>
            <span className="spacer" />
            <span className="faint">
              {b.correct}/{b.seen}
            </span>
            <strong style={{ width: 44, textAlign: "right", color: b.rate < 50 ? "var(--bad)" : b.rate < 75 ? "var(--warn)" : "var(--good)" }}>
              {b.rate.toFixed(0)}%
            </strong>
          </div>
          <div className="bar">
            <span style={{ width: `${b.rate}%`, background: b.rate < 50 ? "var(--bad)" : b.rate < 75 ? "var(--warn)" : "var(--good)" }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function Trend({ points, labels }: { points: number[]; labels: string[] }) {
  const W = 600;
  const H = 160;
  const pad = 26;
  const min = Math.min(0, ...points);
  const x = (i: number) => pad + (points.length === 1 ? (W - 2 * pad) / 2 : (i * (W - 2 * pad)) / (points.length - 1));
  const y = (v: number) => H - pad - ((v - min) / (100 - min)) * (H - 2 * pad);
  const d = points.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join("");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto" }} role="img" aria-label="Score trend">
      {[0, 50, 100].map((g) => (
        <g key={g}>
          <line x1={pad} x2={W - pad} y1={y(g)} y2={y(g)} stroke="var(--line)" strokeDasharray={g ? "3 4" : undefined} />
          <text x={4} y={y(g) + 4} className="svg-small">
            {g}
          </text>
        </g>
      ))}
      <path d={d} fill="none" stroke="var(--accent)" strokeWidth={2.5} />
      {points.map((v, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(v)} r={4.5} fill="var(--accent)" />
          <text x={x(i)} y={y(v) - 9} textAnchor="middle" className="svg-small">
            {v.toFixed(0)}
          </text>
          <text x={x(i)} y={H - 6} textAnchor="middle" className="svg-small">
            {labels[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

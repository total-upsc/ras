import { useState } from "react";
import { Link } from "react-router-dom";
import { SUBJECTS, slug } from "@/content";
import { useStore } from "@/sync/store";
import { cardsKnown, chapterProgress } from "./progress";

const KEY = "rasprep:subject";

export default function LearnHome() {
  const progress = useStore((s) => s.progress);
  const [open, setOpen] = useState(() => localStorage.getItem(KEY) ?? SUBJECTS[0]?.id ?? "");
  const shown = SUBJECTS.find((s) => s.id === open) ?? SUBJECTS[0];
  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Learn</div>
        <h1>Chapter by chapter</h1>
        <p className="muted">Read a section, play with its diagram until you can explain it, then mark it learned.</p>
      </div>
      <div className="row" role="group" aria-label="Subject">
        {SUBJECTS.map((s) => (
          <button
            key={s.id}
            type="button"
            className="chip"
            aria-pressed={s === shown}
            onClick={() => {
              localStorage.setItem(KEY, s.id);
              setOpen(s.id);
            }}
          >
            {s.title}
          </button>
        ))}
      </div>
      {SUBJECTS.filter((s) => s === shown).map((s) => (
        <section key={s.id} className="stack">
          <h2>{s.title}</h2>
          <div className="grid grid-2">
            {s.chapters.map((c) => {
              const pct = Math.round(chapterProgress(c, progress) * 100);
              return (
                <Link key={c.id} to={`/learn/${slug(c.id)}`} className="card" style={{ textDecoration: "none", color: "inherit" }}>
                  <div className="row">
                    <span className="eyebrow">Chapter {c.number}</span>
                    <span className="spacer" />
                    {c.lectures && <span className="faint">{c.lectures}</span>}
                  </div>
                  <h3 style={{ marginTop: 6 }}>{c.title}</h3>
                  <p className="muted" style={{ fontSize: "0.93rem" }}>
                    {c.summary}
                  </p>
                  <div className="bar" aria-label={`${pct}% learned`}>
                    <span style={{ width: `${pct}%` }} />
                  </div>
                  <div className="row faint" style={{ marginTop: 8 }}>
                    <span>{pct}% learned</span>
                    <span>·</span>
                    <span>
                      {cardsKnown(c, progress)}/{c.flashcards.length} cards known
                    </span>
                    <span>·</span>
                    <span>{c.questions.length} questions</span>
                  </div>
                </Link>
              );
            })}
            <div className="card" style={{ borderStyle: "dashed", boxShadow: "none", background: "transparent" }}>
              <span className="eyebrow">Next</span>
              <h3 style={{ marginTop: 6 }}>More chapters</h3>
              <p className="faint">Chapters are added one by one, each with its own diagrams and test bank.</p>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import type { Block } from "@/domain/types";
import { chapterById, unslug, slug } from "@/content";
import { markSection, useStore } from "@/sync/store";
import { BlockView } from "./Blocks";
import { Flashcards } from "./Flashcards";
import { SectionCheck } from "./SectionCheck";
import { chapterProgress, sectionKey } from "./progress";

type Mode = "read" | "recall" | "quick";
const MODES: [Mode, string, string][] = [
  ["read", "Lesson", "Full lesson with diagrams. Tap 'Check yourself' under a section for 5 quick questions."],
  ["recall", "Recall", "Key words, numbers and table answers are covered. Say it first, then tap to check."],
  ["quick", "Quick notes", "Only the key boxes, memory tricks and tables, for fast revision."],
];
/** What stays in the quick notes: no long text and no diagrams. */
const inQuickNotes = (b: Block) => b.type === "callout" || b.type === "mnemonic" || b.type === "table";

export default function ChapterPage() {
  const { chapter: param = "" } = useParams();
  const ch = chapterById(unslug(param));
  const progress = useStore((s) => s.progress);
  const [active, setActive] = useState<string>(ch?.sections[0]?.id ?? "");

  const [mode, setMode] = useState<Mode>("read");

  // highlight the section in view in the side list
  useEffect(() => {
    if (!ch) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setActive(top.target.id);
      },
      { rootMargin: "-80px 0px -60% 0px" },
    );
    ch.sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ch]);

  if (!ch) return <Navigate to="/learn" replace />;
  const pct = Math.round(chapterProgress(ch, progress) * 100);

  return (
    <div className="chapter-layout">
      <aside className="chapter-nav">
        <Link to="/learn" className="faint" style={{ textDecoration: "none" }}>
          ← All chapters
        </Link>
        <div className="eyebrow" style={{ marginTop: 12 }}>
          Chapter {ch.number}
        </div>
        <strong>{ch.title}</strong>
        <div className="bar" style={{ margin: "10px 0 4px" }}>
          <span style={{ width: `${pct}%` }} />
        </div>
        <div className="faint">{pct}% learned</div>
        <ol>
          {ch.sections.map((s) => {
            const done = progress.sections[sectionKey(ch.id, s.id)]?.done;
            return (
              <li key={s.id}>
                <a
                  href={`#/learn/${param}`}
                  onClick={(e) => (e.preventDefault(), document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }))}
                  className={active === s.id ? "on" : undefined}
                >
                  <span className={`tick${done ? " done" : ""}`}>{done ? "✓" : ""}</span>
                  {s.title}
                </a>
              </li>
            );
          })}
          <li>
            <a href={`#/learn/${param}`} onClick={(e) => (e.preventDefault(), document.getElementById("flashcards")?.scrollIntoView({ behavior: "smooth" }))}>
              <span className="tick">★</span>Flashcards
            </a>
          </li>
        </ol>
      </aside>

      <article className="stack" style={{ minWidth: 0 }}>
        <header>
          <div className="eyebrow">
            Chapter {ch.number} {ch.lectures ? `· ${ch.lectures}` : ""}
          </div>
          <h1>{ch.title}</h1>
          <p className="muted">{ch.summary}</p>
          <div className="seg" role="group" aria-label="How to study">
            {MODES.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>
                {label}
              </button>
            ))}
          </div>
          <p className="faint" style={{ margin: "8px 0 0" }}>
            {MODES.find(([id]) => id === mode)![2]}
          </p>
        </header>

        {ch.sections.map((s, i) => {
          const key = sectionKey(ch.id, s.id);
          const done = !!progress.sections[key]?.done;
          return (
            <section key={s.id} id={s.id} className="card stack" style={{ scrollMarginTop: 80 }}>
              <div className="row">
                <span className="eyebrow">
                  {i + 1} / {ch.sections.length}
                </span>
              </div>
              <h2 style={{ marginTop: -6 }}>{s.title}</h2>
              {s.blocks.map((b, j) => (mode !== "quick" || inQuickNotes(b) ? <BlockView key={`${mode}-${j}`} block={b} recall={mode === "recall"} /> : null))}
              <SectionCheck section={s} />
              <div className="row" style={{ justifyContent: "flex-end" }}>
                <button type="button" className={`btn${done ? "" : " primary"}`} onClick={() => markSection(key, !done)}>
                  {done ? "✓ Learned (undo)" : "Mark as learned"}
                </button>
              </div>
            </section>
          );
        })}

        <section id="flashcards" className="card stack" style={{ scrollMarginTop: 80 }}>
          <h2>Flashcards</h2>
          <Flashcards chapter={ch} />
        </section>

        <section className="card row" style={{ background: "var(--ink)", color: "var(--bg)" }}>
          <div>
            <strong>Ready? Test this chapter at Prelims level.</strong>
            <div style={{ opacity: 0.75, fontSize: "0.9rem" }}>{ch.questions.length} questions · statements, A-R, match, map, order, applied</div>
          </div>
          <span className="spacer" />
          <Link to={`/test?chapter=${slug(ch.id)}`} className="btn primary">
            Start test
          </Link>
        </section>
      </article>
    </div>
  );
}

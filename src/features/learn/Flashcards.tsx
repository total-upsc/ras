import { useMemo, useState } from "react";
import type { Chapter } from "@/domain/types";
import { rateCard, useStore } from "@/sync/store";
import { cardKey } from "./progress";

const BOX_LABEL = ["New", "Seen", "Getting there", "Known", "Mastered"];

/** Leitner flashcards: weakest cards come first; "knew it" moves a card up a box. */
export function Flashcards({ chapter }: { chapter: Chapter }) {
  const cards = useStore((s) => s.progress.cards);
  const boxOf = (id: string) => cards[cardKey(chapter.id, id)]?.box ?? 0;
  // order fixed when the deck opens so cards do not jump while answering
  const deck = useMemo(
    () => [...chapter.flashcards].sort((a, b) => boxOf(a.id) - boxOf(b.id) || Math.random() - 0.5),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [chapter.id],
  );
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = deck[i % deck.length]!;
  const box = boxOf(card.id);

  const answer = (knew: boolean) => {
    rateCard(cardKey(chapter.id, card.id), knew ? Math.min(4, box + 1) : 0);
    setFlipped(false);
    setI((x) => x + 1);
  };

  const counts = [0, 1, 2, 3, 4].map((b) => chapter.flashcards.filter((c) => boxOf(c.id) === b).length);

  return (
    <div className="stack">
      <div className="row faint">
        {counts.map((n, b) => (
          <span key={b} className="chip">
            {BOX_LABEL[b]}: {n}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className="card"
        style={{ width: "100%", minHeight: 170, cursor: "pointer", textAlign: "center", display: "grid", placeItems: "center", fontSize: "1.15rem" }}
        aria-label={flipped ? "Answer, tap to see question" : "Question, tap to see answer"}
      >
        <div>
          <div className="eyebrow" style={{ marginBottom: 8 }}>
            {flipped ? "Answer" : `Card ${(i % deck.length) + 1} of ${deck.length} · ${BOX_LABEL[box]}`}
          </div>
          <div style={{ fontWeight: flipped ? 500 : 700 }}>{flipped ? card.back : card.front}</div>
          {!flipped && (
            <div className="faint" style={{ marginTop: 10 }}>
              Say the answer out loud, then tap
            </div>
          )}
        </div>
      </button>
      {flipped && (
        <div className="row" style={{ justifyContent: "center" }}>
          <button type="button" className="btn" onClick={() => answer(false)}>
            Didn't know
          </button>
          <button type="button" className="btn primary" onClick={() => answer(true)}>
            Knew it
          </button>
        </div>
      )}
    </div>
  );
}

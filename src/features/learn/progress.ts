import type { Chapter, Progress } from "@/domain/types";

export const sectionKey = (chapterId: string, sectionId: string) => `${chapterId}#${sectionId}`;
export const cardKey = (chapterId: string, cardId: string) => `${chapterId}#${cardId}`;

/** 0..1 share of sections marked learned */
export function chapterProgress(ch: Chapter, p: Progress): number {
  if (!ch.sections.length) return 0;
  const done = ch.sections.filter((s) => p.sections[sectionKey(ch.id, s.id)]?.done).length;
  return done / ch.sections.length;
}

/** Flashcards known well (Leitner box 3+) */
export function cardsKnown(ch: Chapter, p: Progress): number {
  return ch.flashcards.filter((c) => (p.cards[cardKey(ch.id, c.id)]?.box ?? 0) >= 3).length;
}

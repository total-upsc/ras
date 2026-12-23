import { describe, expect, it } from "vitest";
import { ALL_CHAPTERS, QUESTIONS, SUBJECTS } from "./index";
import { isFigure } from "./figures";
import { DIAGRAM_IDS } from "@/features/diagrams/ids";

// Guards every chapter, present and future: a broken question fails the build.
describe.each(ALL_CHAPTERS.map((c) => [c.id, c] as const))("chapter %s", (_id, ch) => {
  it("does not favour one answer letter", () => {
    const count = [0, 0, 0, 0];
    for (const q of ch.questions) count[q.answer]!++;
    for (const n of count) expect(n / ch.questions.length).toBeLessThan(0.4);
  });

  it("has unique question ids", () => {
    const ids = ch.questions.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(ch.questions.map((q) => [q.id, q] as const))("%s is well formed", (_qid, q) => {
    expect(q.options).toHaveLength(4);
    expect(new Set(q.options).size).toBe(4);
    expect(q.optionNotes).toHaveLength(4);
    expect([0, 1, 2, 3]).toContain(q.answer);
    expect(q.explanation.length).toBeGreaterThan(10);
    expect(Object.keys(ch.concepts)).toContain(q.concept);
    if (q.kind === "statements" || q.kind === "how-many" || q.kind === "order") expect(q.statements?.length).toBeGreaterThan(1);
    if (q.kind === "assertion") expect(q.stem).toMatch(/^Assertion \(A\): .+\nReason \(R\): .+/);
    if (q.kind === "match") expect(q.list).toBeDefined();
    if (q.kind === "figure") expect(isFigure(q.picture?.props?.fig)).toBe(true);
    if (q.figure) expect(DIAGRAM_IDS).toContain(q.figure.diagram);
  });

  it("only uses known diagrams in its lessons", () => {
    for (const s of ch.sections) for (const b of s.blocks) if (b.type === "diagram") expect(DIAGRAM_IDS).toContain(b.diagram);
  });

  it("has unique section and flashcard ids", () => {
    expect(new Set(ch.sections.map((s) => s.id)).size).toBe(ch.sections.length);
    expect(new Set(ch.flashcards.map((c) => c.id)).size).toBe(ch.flashcards.length);
  });
});

describe("ready papers", () => {
  it("only use real questions, each once", () => {
    for (const m of SUBJECTS.flatMap((s) => s.mocks ?? [])) {
      expect(new Set(m.questionIds).size).toBe(m.questionIds.length);
      for (const id of m.questionIds) expect(QUESTIONS.has(id), id).toBe(true);
    }
  });
});

describe("question ids", () => {
  it("are unique across all chapters", () => {
    const ids = ALL_CHAPTERS.flatMap((c) => c.questions.map((q) => q.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
});

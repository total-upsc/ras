import { describe, expect, it } from "vitest";
import { ALL_CHAPTERS } from "@/content";
import { drillFromSection } from "./drill";
import { maskPieces } from "./mask";

describe("recall masks", () => {
  it("covers numbers and key words, and loses no text", () => {
    const line = "LUNI = 692 km long, NOT 550.";
    const p = maskPieces(line);
    expect(p.map((x) => x.text).join("")).toBe(line);
    expect(p.filter((x) => x.hidden).map((x) => x.text.trim())).toEqual(["LUNI", "692 km", "550."]);
  });
});

describe.each(ALL_CHAPTERS.map((c) => [c.id, c] as const))("learn page of %s", (_id, ch) => {
  it("makes sound quick questions", () => {
    const items = ch.sections.flatMap((s) => drillFromSection(s));
    expect(items.length).toBeGreaterThan(20);
    for (const q of items) {
      expect(q.options).toContain(q.answer);
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(q.options.length).toBeGreaterThanOrEqual(3);
    }
  });

  it.each(ch.sections.map((s) => [s.id, s] as const))("section %s can be practised, not only read", (_s, s) => {
    const active = s.blocks.some(
      (b) =>
        b.type === "diagram" ||
        b.type === "table" ||
        b.type === "mnemonic" ||
        (b.type === "points" && b.items.some((t) => maskPieces(t).some((p) => p.hidden))) ||
        ((b.type === "callout" || b.type === "text") && maskPieces(b.text).some((p) => p.hidden)),
    );
    expect(active).toBe(true);
  });
});

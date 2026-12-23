import { describe, expect, it } from "vitest";
import { RAW, type FigureId } from "./data";
import { figure, isFigure, PATTERNS, type Pattern } from "./index";

describe("figures", () => {
  it("have shapes that stay inside the picture and never repeat", () => {
    for (const id of Object.keys(RAW) as FigureId[]) {
      const f = figure(id);
      expect(f.shapes.length).toBeGreaterThan(0);
      const corners = f.shapes.map((s) => s.points.split(" ").sort().join(" "));
      expect(new Set(corners).size, id).toBe(corners.length);
      for (const s of f.shapes)
        for (const p of s.points.split(" ")) {
          const [x = -9, y = -9] = p.split(",").map(Number);
          expect(x >= -3 && x <= f.width + 3 && y >= -3 && y <= f.height + 3, `${id} ${p}`).toBe(true);
        }
    }
  });
});

describe.each(Object.entries(PATTERNS) as [string, Pattern][])("formula %s", (_k, p) => {
  it("equals the real count for every size", () => {
    for (let a = p.a.min; a <= p.a.max; a++)
      for (let b = p.b?.min ?? 1; b <= (p.b?.max ?? 1); b++) {
        const id = p.id(a, b);
        expect(isFigure(id), id).toBe(true);
        const [steps, n] = p.work(a, b);
        expect(n, id).toBe(figure(id as FigureId).shapes.length);
        expect(steps.endsWith(String(n)), steps).toBe(true);
      }
  });
});

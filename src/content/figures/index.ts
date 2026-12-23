import { RAW, type FigureId, type RawFigure } from "./data";

export type { FigureId };
export type FigureKind = "tri" | "sq" | "rect" | "rhombus";

export interface Shape {
  /** how many small pieces make this shape */
  pieces: number;
  /** "x,y x,y ..." for a polygon */
  points: string;
}

export interface Figure {
  id: FigureId;
  kind: FigureKind;
  width: number;
  height: number;
  lines: [number, number, number, number][];
  shapes: Shape[];
  circle?: [number, number, number];
}

const nums = (s: string) => s.split(",").map(Number);
const pairs = (n: number[]) => n.flatMap((v, i) => (i % 2 ? [] : [`${v},${n[i + 1]}`])).join(" ");

export const isFigure = (id: unknown): id is FigureId => typeof id === "string" && id in RAW;

const cache = new Map<FigureId, Figure>();
export function figure(id: FigureId): Figure {
  const old = cache.get(id);
  if (old) return old;
  const raw: RawFigure = RAW[id];
  const [width = 300, height = 200] = nums(raw.size);
  const made: Figure = {
    id,
    kind: id.split(":")[1] as FigureKind,
    width,
    height,
    lines: raw.lines.split(" ").map((l) => nums(l) as [number, number, number, number]),
    shapes: raw.shapes.split(" ").map((s) => {
      const [p, pts] = s.split("/") as [string, string];
      return { pieces: Number(p), points: pairs(nums(pts)) };
    }),
    circle: raw.circle ? (nums(raw.circle) as [number, number, number]) : undefined,
  };
  cache.set(id, made);
  return made;
}

export const NAME: Record<FigureKind, [string, string]> = {
  tri: ["triangle", "triangles"],
  sq: ["square", "squares"],
  rect: ["rectangle", "rectangles"],
  rhombus: ["rhombus", "rhombuses"],
};

/** [pieces, how many shapes have that size], smallest first */
export function bySize(f: Figure): [number, number][] {
  const m = new Map<number, number>();
  for (const s of f.shapes) m.set(s.pieces, (m.get(s.pieces) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => a[0] - b[0]);
}

export const sumLine = (f: Figure) => {
  const s = bySize(f);
  return s.length > 1 ? `${s.map(([, n]) => n).join(" + ")} = ${f.shapes.length}` : `${f.shapes.length}`;
};

export const all = (n: number) => Array.from({ length: n }, (_, i) => i + 1);
export const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
/** 1, 3, 6, 10 ... */
export const running = (n: number) => all(n).map((k) => (k * (k + 1)) / 2);

export interface Pattern {
  title: string;
  a: { label: string; min: number; max: number; start: number };
  b?: { label: string; min: number; max: number; start: number };
  id: (a: number, b: number) => string;
  rule: string;
  /** the working, with the numbers put in; the last number is the answer */
  work: (a: number, b: number) => [steps: string, answer: number];
}

/** The figures that have a formula. A test compares each one with a real count. */
export const PATTERNS = {
  fan: {
    title: "Lines from the top corner",
    a: { label: "Parts on the base", min: 2, max: 6, start: 4 },
    b: { label: "Flat lines (with base)", min: 1, max: 3, start: 1 },
    id: (a, b) => `fan-${a}-${b}:tri`,
    rule: "Add 1 to the number of parts. Multiply by the flat lines.",
    work: (a, b) => {
      const t = sum(all(a));
      return [`${all(a).join(" + ")} = ${t}${b > 1 ? `. Then ${t} x ${b} flat lines = ${t * b}` : ""}`, t * b];
    },
  },
  mid: {
    title: "All lines meet in the centre",
    a: { label: "Parts round the centre", min: 4, max: 8, start: 8 },
    id: (a) => `mid-${a}:tri`,
    rule: "Parts x 2.",
    work: (a) => [`${a} x 2 = ${a * 2}`, a * 2],
  },
  nest: {
    title: "Triangle inside triangle",
    a: { label: "Triangles drawn", min: 1, max: 5, start: 3 },
    id: (a) => `nest-${a}:tri`,
    rule: "Start with 1. Each new one inside adds 4.",
    work: (a) => [a === 1 ? "1" : `1${" + 4".repeat(a - 1)} = ${4 * a - 3}`, 4 * a - 3],
  },
  rows: {
    title: "Triangle cut into rows",
    a: { label: "Rows", min: 2, max: 6, start: 4 },
    id: (a) => `rows-${a}:tri`,
    rule: "Add the running totals. Then skip the last one, take the one before, and every second one after that.",
    work: (a) => {
      const t = running(a);
      const back = t.filter((_, i) => (a - 1 - i) % 2 === 1).reverse();
      const n = sum(t) + sum(back);
      return [`${t.join(" + ")} = ${sum(t)}. Then add ${back.join(" + ")}${back.length > 1 ? ` = ${sum(back)}` : ""}. Total ${n}`, n];
    },
  },
  gridx: {
    title: "Square grid with both big diagonals",
    a: { label: "Boxes on one side", min: 2, max: 6, start: 3 },
    id: (a) => `gridx-${a}:tri`,
    rule: "Odd side: 2 x (n + 1) x (n + 1). Even side: 2 x n x (n + 2).",
    work: (a) => (a % 2 ? [`2 x ${a + 1} x ${a + 1} = ${2 * (a + 1) ** 2}`, 2 * (a + 1) ** 2] : [`2 x ${a} x ${a + 2} = ${2 * a * (a + 2)}`, 2 * a * (a + 2)]),
  },
  net: {
    title: "Slanting net inside a box",
    a: { label: "Parts on each side", min: 2, max: 4, start: 2 },
    id: (a) => `net-${a}:tri`,
    rule: "2 x n x (n + 3).",
    work: (a) => [`2 x ${a} x ${a + 3} = ${2 * a * (a + 3)}`, 2 * a * (a + 3)],
  },
  two: {
    title: "Lines from two corners",
    a: { label: "Lines from the top", min: 1, max: 3, start: 1 },
    b: { label: "Lines from the left", min: 1, max: 3, start: 1 },
    id: (a, b) => `two-${a}-${b}:tri`,
    rule: "Add 1 to each count and multiply. Multiply by the two new numbers added together. Halve it.",
    work: (a, b) => {
      const n = ((a + 1) * (b + 1) * (a + b + 2)) / 2;
      return [`${a + 1} x ${b + 1} x (${a + 1} + ${b + 1}) / 2 = ${n}`, n];
    },
  },
  boxes: {
    title: "Boxes in a row, each with an X",
    a: { label: "Boxes", min: 1, max: 4, start: 3 },
    id: (a) => `boxes-${a}:tri`,
    rule: "10 for each box, then minus 2.",
    work: (a) => [`${a} x 10 - 2 = ${10 * a - 2}`, 10 * a - 2],
  },
} satisfies Record<string, Pattern>;

export type PatternKey = keyof typeof PATTERNS;

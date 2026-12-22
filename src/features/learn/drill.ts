import type { Block, Section } from "@/domain/types";

/** One quick question made from a table row. */
export interface DrillItem {
  prompt: string;
  answer: string;
  options: string[];
}

type Table = Extract<Block, { type: "table" }>;

const clean = (s: string) => s.trim();
const usable = (s: string) => clean(s).length > 1;
/** Two options must not both be right: "Udaipur" and "Udaipur, Rajsamand" never appear together. */
const overlaps = (a: string, b: string) => {
  const x = a.toLowerCase();
  const y = b.toLowerCase();
  return x.includes(y) || y.includes(x);
};
/** The prompt must not give the answer away ("Mukundra hills" -> "Mukundra, 120 km"). */
const leaks = (prompt: string, answer: string) => {
  const words = (s: string) => s.toLowerCase().match(/[a-z]{4,}/g) ?? [];
  const p = new Set(words(prompt));
  return words(answer).some((w) => p.has(w));
};

const shuffle = <T>(a: T[], rnd: () => number) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [b[i], b[j]] = [b[j]!, b[i]!];
  }
  return b;
};

/** "Fact | Value | Fact | Value" cards are really one two-column table. */
function unfold(t: Table): Table {
  const half = t.head.length / 2;
  if (t.head.length < 4 || !Number.isInteger(half) || t.head.slice(0, half).join() !== t.head.slice(half).join()) return t;
  return { ...t, head: t.head.slice(0, half), rows: t.rows.flatMap((r) => [r.slice(0, half), r.slice(half)]) };
}

/** Choose up to 3 wrong options that are clearly different from the answer and from each other. */
function item(prompt: string, answer: string, pool: string[], rnd: () => number): DrillItem | null {
  if (!usable(answer) || !usable(prompt) || leaks(prompt, answer)) return null;
  const wrong: string[] = [];
  for (const c of shuffle(pool, rnd)) {
    if (wrong.length === 3) break;
    if (usable(c) && !overlaps(c, answer) && !wrong.some((w) => overlaps(w, c))) wrong.push(c);
  }
  if (wrong.length < 2) return null;
  return { prompt, answer, options: shuffle([answer, ...wrong], rnd) };
}

export function drillFromTable(table: Table, rnd: () => number = Math.random): DrillItem[] {
  const t = unfold(table);
  const out: (DrillItem | null)[] = [];
  const keys = t.rows.map((r) => r[0] ?? "");
  const count = (list: string[], v: string) => list.filter((x) => x === v).length;

  if (!t.head[0]) {
    // comparison table: things across the top, properties down the side
    for (const r of t.rows)
      for (let j = 1; j < r.length; j++)
        if (count(r, r[j]!) === 1)
          out.push(
            item(
              `${t.head[j]} - ${r[0]}?`,
              r[j]!,
              r.filter((_, k) => k > 0 && k !== j),
              rnd,
            ),
          );
    return out.filter((x) => x !== null);
  }

  for (let j = 1; j < t.head.length; j++) {
    const col = t.rows.map((r) => r[j] ?? "");
    t.rows.forEach((_r, i) => {
      const [key, val] = [keys[i]!, col[i]!];
      if (count(keys, key) === 1) out.push(item(`${key} - ${t.head[j]!.toLowerCase()}?`, val, col, rnd));
      if (count(col, val) === 1) out.push(item(`${val} - which ${t.head[0]!.toLowerCase()}?`, key, keys, rnd));
    });
  }
  return out.filter((x) => x !== null);
}

/** Every quick question a section can give. */
export function drillFromSection(s: Section, rnd: () => number = Math.random): DrillItem[] {
  return s.blocks.flatMap((b) => (b.type === "table" ? drillFromTable(b, rnd) : []));
}

/** A short mixed round. */
export const drillRound = (s: Section, size = 5, rnd: () => number = Math.random) => shuffle(drillFromSection(s, rnd), rnd).slice(0, size);

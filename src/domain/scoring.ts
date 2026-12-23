import type { Attempt, Question, Response, Skill } from "./types";

/** RAS Prelims marking: every question carries equal marks, a wrong answer costs one third. */
export const NEGATIVE = 1 / 3;

export interface Score {
  total: number;
  attempted: number;
  correct: number;
  wrong: number;
  left: number;
  /** marks on a per-question scale: correct - wrong/3 */
  marks: number;
  /** marks as % of total */
  percent: number;
  /** correct / attempted */
  accuracy: number;
  timeMs: number;
}

export const isCorrect = (r: Response) => r.chosen !== null && r.chosen === r.answer;

export function score(responses: Response[]): Score {
  const total = responses.length;
  const attempted = responses.filter((r) => r.chosen !== null).length;
  const correct = responses.filter(isCorrect).length;
  const wrong = attempted - correct;
  const marks = correct - wrong * NEGATIVE;
  return {
    total,
    attempted,
    correct,
    wrong,
    left: total - attempted,
    marks,
    percent: total ? (marks / total) * 100 : 0,
    accuracy: attempted ? (correct / attempted) * 100 : 0,
    timeMs: responses.reduce((s, r) => s + r.timeMs, 0),
  };
}

export interface Bucket {
  key: string;
  label: string;
  seen: number;
  correct: number;
  wrong: number;
  left: number;
  /** correct / seen, 0..100 */
  rate: number;
}

/** Group every response of every attempt by a key taken from its question. */
export function breakdown(attempts: Attempt[], questions: Map<string, Question>, keyOf: (q: Question) => string, labelOf: (key: string) => string): Bucket[] {
  const map = new Map<string, Bucket>();
  for (const a of attempts) {
    for (const r of a.responses) {
      const q = questions.get(r.questionId);
      if (!q) continue;
      const key = keyOf(q);
      const b = map.get(key) ?? { key, label: labelOf(key), seen: 0, correct: 0, wrong: 0, left: 0, rate: 0 };
      b.seen++;
      if (r.chosen === null) b.left++;
      else if (isCorrect(r)) b.correct++;
      else b.wrong++;
      map.set(key, b);
    }
  }
  return [...map.values()].map((b) => ({ ...b, rate: b.seen ? (b.correct / b.seen) * 100 : 0 })).sort((a, b) => a.rate - b.rate);
}

/** The newest answer per question across all attempts: what you know *now*. */
export function latestByQuestion(attempts: Attempt[]): Map<string, Response & { at: string }> {
  const out = new Map<string, Response & { at: string }>();
  const sorted = [...attempts].sort((a, b) => a.finishedAt.localeCompare(b.finishedAt));
  for (const a of sorted) for (const r of a.responses) out.set(r.questionId, { ...r, at: a.finishedAt });
  return out;
}

export const SKILL_LABEL: Record<Skill, string> = {
  recall: "Direct recall",
  concept: "Concept (why / how)",
  elimination: "Statements & elimination",
  spatial: "Map, figure & direction",
  chronology: "Order & age",
  indirect: "Indirect / applied",
};

export const formatTime = (ms: number) => {
  const s = Math.round(ms / 1000);
  return s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`;
};

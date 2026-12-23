// The test in progress, kept in localStorage so a reload or closed tab does not lose it.

import { useSyncExternalStore } from "react";
import { ALL_CHAPTERS, CHAPTER_OF_QUESTION, QUESTIONS, SUBJECTS } from "@/content";
import type { Attempt, Choice, Question, Response, Skill } from "@/domain/types";
import { latestByQuestion } from "@/domain/scoring";

export type Mode = "exam" | "practice";

export interface TestSession {
  id: string;
  title: string;
  chapterIds: string[];
  mode: Mode;
  questionIds: string[];
  startedAt: string;
  /** exam only: hard time limit */
  limitMs: number | null;
  current: number;
  answers: Record<string, Choice>;
  /** practice: answer locked and explained */
  revealed: Record<string, boolean>;
  marked: string[];
  timeMs: Record<string, number>;
}

/** RAS Prelims: 150 questions in 3 hours = 72 seconds a question. */
export const SECONDS_PER_QUESTION = 72;

const KEY = "rasprep:session:v1";
let current: TestSession | null = load();
const listeners = new Set<() => void>();

function load(): TestSession | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as TestSession;
    // drop questions that no longer exist (content edited since)
    s.questionIds = s.questionIds.filter((id) => QUESTIONS.has(id));
    return s.questionIds.length ? s : null;
  } catch {
    return null;
  }
}

function save(s: TestSession | null) {
  current = s;
  try {
    if (s) localStorage.setItem(KEY, JSON.stringify(s));
    else localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export const session = {
  get: () => current,
  set: (s: TestSession | null) => save(s),
  update: (fn: (s: TestSession) => TestSession) => current && save(fn(current)),
  subscribe: (l: () => void) => (listeners.add(l), () => listeners.delete(l)),
};

export const useSession = () => useSyncExternalStore(session.subscribe, session.get);

export const newId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

const shuffle = <T>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j]!, b[i]!];
  }
  return b;
};

export type Focus = "all" | "mistakes" | "unseen";

export interface TestOptions {
  chapterIds: string[];
  mode: Mode;
  count: number | "all";
  skills: Skill[]; // empty = all
  focus: Focus;
  /** fixed list (e.g. "retry the wrong ones") - overrides the filters */
  questionIds?: string[];
  title?: string;
}

/** Which questions a set of options would give (before the count cut). */
export function poolFor(opts: TestOptions, attempts: Attempt[]): Question[] {
  if (opts.questionIds) return opts.questionIds.map((id) => QUESTIONS.get(id)).filter((q): q is Question => !!q);
  const latest = latestByQuestion(attempts);
  return ALL_CHAPTERS.filter((c) => opts.chapterIds.includes(c.id))
    .flatMap((c) => c.questions)
    .filter((q) => !opts.skills.length || opts.skills.includes(q.skill))
    .filter((q) => {
      const last = latest.get(q.id);
      if (opts.focus === "mistakes") return !!last && last.chosen !== last.answer;
      if (opts.focus === "unseen") return !last;
      return true;
    });
}

export function startTest(opts: TestOptions, attempts: Attempt[]): TestSession | null {
  const pool = shuffle(poolFor(opts, attempts));
  const picked = opts.count === "all" ? pool : pool.slice(0, opts.count);
  if (!picked.length) return null;
  const chapterIds = opts.questionIds ? [...new Set(picked.map((q) => CHAPTER_OF_QUESTION.get(q.id)!.id))] : opts.chapterIds;
  const names = SUBJECTS.map((s) => [s.short, s.chapters.filter((c) => chapterIds.includes(c.id)).map((c) => c.number)] as const)
    .filter(([, n]) => n.length)
    .map(([short, n]) => `${short} Ch ${n.join(", ")}`);
  const s: TestSession = {
    id: newId(),
    title: opts.title ?? `${names.join(" + ")} · ${opts.mode === "exam" ? "Exam" : "Practice"}`,
    chapterIds,
    mode: opts.mode,
    questionIds: picked.map((q) => q.id),
    startedAt: new Date().toISOString(),
    limitMs: opts.mode === "exam" ? picked.length * SECONDS_PER_QUESTION * 1000 : null,
    current: 0,
    answers: {},
    revealed: {},
    marked: [],
    timeMs: {},
  };
  session.set(s);
  return s;
}

/** Turn a finished session into a saved, immutable attempt. */
export function toAttempt(s: TestSession, device: string): Attempt {
  const responses: Response[] = s.questionIds.map((id) => ({
    questionId: id,
    chosen: s.answers[id] ?? null,
    answer: QUESTIONS.get(id)!.answer,
    timeMs: Math.round(s.timeMs[id] ?? 0),
  }));
  return {
    id: s.id,
    chapterIds: s.chapterIds,
    title: s.title,
    mode: s.mode,
    startedAt: s.startedAt,
    finishedAt: new Date().toISOString(),
    device,
    responses,
  };
}

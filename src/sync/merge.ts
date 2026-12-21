// Pure merge rules. Two devices can both be offline, both save, and later both
// sync: nothing is lost and both end up with the same data.
//
//   attempts  - immutable once finished, so the merge is a union by id
//   progress  - every key keeps the version with the newest timestamp

import type { Attempt, Progress } from "@/domain/types";

export const emptyProgress = (): Progress => ({ sections: {}, cards: {} });

export function mergeAttempts(a: Attempt[], b: Attempt[]): Attempt[] {
  const byId = new Map<string, Attempt>();
  for (const x of a) byId.set(x.id, x);
  for (const x of b) if (!byId.has(x.id)) byId.set(x.id, x);
  return [...byId.values()].sort((x, y) => x.finishedAt.localeCompare(y.finishedAt));
}

function newest<T extends { at: string }>(a: Record<string, T>, b: Record<string, T>): Record<string, T> {
  const out: Record<string, T> = { ...a };
  for (const [k, v] of Object.entries(b)) {
    const mine = out[k];
    if (!mine || v.at > mine.at) out[k] = v;
  }
  return out;
}

export function mergeProgress(a: Progress, b: Progress): Progress {
  return { sections: newest(a.sections ?? {}, b.sections ?? {}), cards: newest(a.cards ?? {}, b.cards ?? {}) };
}

/** "2026-12" — attempts are stored one file per month so no file grows forever. */
export const monthOf = (a: Attempt) => a.finishedAt.slice(0, 7);

export function byMonth(attempts: Attempt[]): Map<string, Attempt[]> {
  const out = new Map<string, Attempt[]>();
  for (const a of attempts) {
    const m = monthOf(a);
    out.set(m, [...(out.get(m) ?? []), a]);
  }
  return out;
}

/** Same content? (key order independent enough for our own objects) */
export const sameJson = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

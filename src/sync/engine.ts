// One sync = pull everything, merge with what this device has, push back only
// what the remote is missing. Safe to run any time, from any device.
//
// Remote layout (private repository):
//   attempts/2026-12.json   { "version": 1, "attempts": Attempt[] }
//   progress.json           Progress

import type { Attempt, Progress } from "@/domain/types";
import { ConflictError, type FileStore } from "./github";
import { byMonth, emptyProgress, mergeAttempts, mergeProgress, sameJson } from "./merge";

export interface LocalData {
  attempts: Attempt[];
  progress: Progress;
}

const RETRIES = 4;
const pretty = (v: unknown) => JSON.stringify(v, null, 1) + "\n";

interface AttemptFile {
  version: 1;
  attempts: Attempt[];
}

function parse<T>(text: string | undefined, fallback: T): T {
  if (!text) return fallback;
  try {
    return JSON.parse(text) as T;
  } catch {
    return fallback;
  }
}

/** Read-merge-write one file until GitHub accepts it. Returns the merged value. */
async function upsert<T>(store: FileStore, path: string, mine: T, merge: (remote: T, mine: T) => T, empty: T, message: string): Promise<T> {
  for (let i = 0; ; i++) {
    const file = await store.read(path);
    const remote = parse<T>(file?.text, empty);
    const merged = merge(remote, mine);
    if (file && sameJson(remote, merged)) return merged; // nothing new to send
    try {
      await store.write(path, pretty(merged), file?.sha ?? null, message);
      return merged;
    } catch (e) {
      if (!(e instanceof ConflictError) || i >= RETRIES) throw e;
    }
  }
}

export async function syncAll(store: FileStore, local: LocalData, device: string): Promise<LocalData> {
  // 1. Pull every month the remote has, plus push months only we have.
  const remoteMonths = (await store.list("attempts")).filter((n) => /^\d{4}-\d{2}\.json$/.test(n)).map((n) => n.slice(0, 7));
  const localMonths = byMonth(local.attempts);
  const months = new Set([...remoteMonths, ...localMonths.keys()]);

  let attempts: Attempt[] = [];
  for (const m of [...months].sort()) {
    const mine: AttemptFile = { version: 1, attempts: localMonths.get(m) ?? [] };
    const merged = await upsert<AttemptFile>(
      store,
      `attempts/${m}.json`,
      mine,
      (remote, me) => ({ version: 1, attempts: mergeAttempts(remote.attempts ?? [], me.attempts) }),
      { version: 1, attempts: [] },
      `Results ${m} (${device})`,
    );
    attempts = mergeAttempts(attempts, merged.attempts);
  }

  // 2. Learning progress: one small file.
  const progress = await upsert<Progress>(store, "progress.json", local.progress, mergeProgress, emptyProgress(), `Progress (${device})`);

  return { attempts, progress };
}

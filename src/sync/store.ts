// The app's saved state: results + learning progress, kept in this browser
// (works offline) and synced to the private GitHub repository when set up.

import { useSyncExternalStore } from "react";
import type { Attempt, Progress } from "@/domain/types";
import { githubStore, type GitHubSettings } from "./github";
import { syncAll } from "./engine";
import { emptyProgress, mergeAttempts, mergeProgress } from "./merge";

export type SyncStatus = "off" | "idle" | "syncing" | "ok" | "error";

export interface State {
  attempts: Attempt[];
  progress: Progress;
  sync: { status: SyncStatus; at: string | null; error: string | null };
  github: GitHubSettings | null;
  device: string;
}

const DATA_KEY = "rasprep:data:v1";
const GH_KEY = "rasprep:github:v1";
const DEVICE_KEY = "rasprep:device:v1";

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked: the in-memory state still works this session */
  }
}

function deviceName(): string {
  const saved = readJson<string | null>(DEVICE_KEY, null);
  if (saved) return saved;
  const ua = typeof navigator === "undefined" ? "" : navigator.userAgent;
  const kind = /Android/i.test(ua) ? "Android" : /iPhone|iPad/i.test(ua) ? "iPhone" : /Windows/i.test(ua) ? "Windows" : /Mac/i.test(ua) ? "Mac" : "Device";
  const name = `${kind}-${Math.random().toString(36).slice(2, 6)}`;
  writeJson(DEVICE_KEY, name);
  return name;
}

const saved = readJson<{ attempts: Attempt[]; progress: Progress; syncAt: string | null }>(DATA_KEY, {
  attempts: [],
  progress: emptyProgress(),
  syncAt: null,
});
const github = readJson<GitHubSettings | null>(GH_KEY, null);

let state: State = {
  attempts: saved.attempts ?? [],
  progress: mergeProgress(emptyProgress(), saved.progress ?? emptyProgress()),
  sync: { status: github ? "idle" : "off", at: saved.syncAt ?? null, error: null },
  github,
  device: deviceName(),
};

const listeners = new Set<() => void>();

function set(patch: Partial<State>) {
  state = { ...state, ...patch };
  writeJson(DATA_KEY, { attempts: state.attempts, progress: state.progress, syncAt: state.sync.at });
  listeners.forEach((l) => l());
}

export const store = {
  get: () => state,
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

/** React hook: re-renders when the selected slice changes. */
export function useStore<T>(select: (s: State) => T): T {
  return useSyncExternalStore(store.subscribe, () => select(state));
}

/* ------------------------------------------------------------------ actions */

export function saveAttempt(a: Attempt) {
  set({ attempts: mergeAttempts(state.attempts, [a]) });
  void syncNow();
}

export function markSection(key: string, done: boolean) {
  set({ progress: { ...state.progress, sections: { ...state.progress.sections, [key]: { done, at: new Date().toISOString() } } } });
  scheduleSync();
}

export function rateCard(key: string, box: number) {
  set({ progress: { ...state.progress, cards: { ...state.progress.cards, [key]: { box, at: new Date().toISOString() } } } });
  scheduleSync();
}

export function setGitHub(cfg: GitHubSettings | null) {
  writeJson(GH_KEY, cfg);
  set({ github: cfg, sync: { status: cfg ? "idle" : "off", at: state.sync.at, error: null } });
  if (cfg) void syncNow();
}

let running: Promise<void> | null = null;
let again = false;

/** Pull + merge + push. Concurrent calls are folded into one extra run. */
export function syncNow(): Promise<void> {
  if (!state.github) return Promise.resolve();
  if (running) {
    again = true;
    return running;
  }
  running = (async () => {
    do {
      again = false;
      set({ sync: { ...state.sync, status: "syncing", error: null } });
      try {
        const merged = await syncAll(githubStore(state.github!), { attempts: state.attempts, progress: state.progress }, state.device);
        // keep anything saved locally while the sync was running
        set({
          attempts: mergeAttempts(merged.attempts, state.attempts),
          progress: mergeProgress(merged.progress, state.progress),
          sync: { status: "ok", at: new Date().toISOString(), error: null },
        });
      } catch (e) {
        set({ sync: { ...state.sync, status: "error", error: e instanceof Error ? e.message : String(e) } });
      }
    } while (again && state.github);
  })().finally(() => {
    running = null;
  });
  return running;
}

let timer: ReturnType<typeof setTimeout> | undefined;
/** Batch quick clicks (marking sections, rating cards) into one sync. */
function scheduleSync() {
  if (!state.github) return;
  clearTimeout(timer);
  timer = setTimeout(() => void syncNow(), 4000);
}

/** Wipe this device's copy (the GitHub copy is kept). */
export function clearLocal() {
  set({ attempts: [], progress: emptyProgress(), sync: { ...state.sync, at: null } });
}

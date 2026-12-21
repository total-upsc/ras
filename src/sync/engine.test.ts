import { describe, expect, it } from "vitest";
import type { Attempt } from "@/domain/types";
import { ConflictError, type FileStore } from "./github";
import { syncAll } from "./engine";
import { emptyProgress } from "./merge";

/** In-memory GitHub: every write must name the current sha, like the real API. */
function fakeStore(opts: { conflictOnce?: string } = {}) {
  const files = new Map<string, { sha: string; text: string }>();
  let n = 0;
  let conflictLeft = opts.conflictOnce ? 1 : 0;
  const s: FileStore & { files: typeof files; writes: number } = {
    files,
    writes: 0,
    async read(path) {
      return files.get(path) ?? null;
    },
    async write(path, text, sha) {
      if (opts.conflictOnce === path && conflictLeft-- > 0) {
        // someone else wrote this file a moment ago
        const other: Attempt = att("other-device", "2026-12-20T10:00:00Z");
        files.set(path, { sha: `s${++n}`, text: JSON.stringify({ version: 1, attempts: [other] }) });
        throw new ConflictError("stale");
      }
      if ((files.get(path)?.sha ?? null) !== sha) throw new ConflictError("stale");
      files.set(path, { sha: `s${++n}`, text });
      s.writes++;
    },
    async list(dir) {
      return [...files.keys()].filter((k) => k.startsWith(dir + "/")).map((k) => k.slice(dir.length + 1));
    },
  };
  return s;
}

const att = (id: string, finishedAt: string): Attempt => ({
  id,
  chapterIds: ["raj-geo/ch01"],
  title: "t",
  mode: "exam",
  startedAt: finishedAt,
  finishedAt,
  device: "d",
  responses: [{ questionId: "q1", chosen: 1, answer: 1, timeMs: 1000 }],
});

describe("sync engine", () => {
  it("two devices end up with the same results", async () => {
    const gh = fakeStore();
    const phone = await syncAll(gh, { attempts: [att("a", "2026-12-01T00:00:00Z")], progress: emptyProgress() }, "phone");
    expect(phone.attempts.map((a) => a.id)).toEqual(["a"]);

    const laptop = await syncAll(gh, { attempts: [att("b", "2026-11-30T00:00:00Z")], progress: emptyProgress() }, "laptop");
    expect(laptop.attempts.map((a) => a.id)).toEqual(["b", "a"]);
    expect([...gh.files.keys()].sort()).toEqual(["attempts/2026-11.json", "attempts/2026-12.json", "progress.json"]);

    const phoneAgain = await syncAll(gh, phone, "phone");
    expect(phoneAgain.attempts.map((a) => a.id)).toEqual(["b", "a"]);
  });

  it("does not rewrite files that already match", async () => {
    const gh = fakeStore();
    const local = { attempts: [att("a", "2026-12-01T00:00:00Z")], progress: emptyProgress() };
    await syncAll(gh, local, "x");
    const before = gh.writes;
    await syncAll(gh, local, "x");
    expect(gh.writes).toBe(before);
  });

  it("merges when another device wrote first (409)", async () => {
    const gh = fakeStore({ conflictOnce: "attempts/2026-12.json" });
    const out = await syncAll(gh, { attempts: [att("mine", "2026-12-21T00:00:00Z")], progress: emptyProgress() }, "x");
    expect(out.attempts.map((a) => a.id).sort()).toEqual(["mine", "other-device"]);
  });

  it("keeps the newest progress per key", async () => {
    const gh = fakeStore();
    await syncAll(gh, { attempts: [], progress: { sections: { s1: { done: true, at: "2026-12-02" } }, cards: {} } }, "a");
    const out = await syncAll(gh, { attempts: [], progress: { sections: { s1: { done: false, at: "2026-12-01" } }, cards: {} } }, "b");
    expect(out.progress.sections.s1).toEqual({ done: true, at: "2026-12-02" });
  });
});

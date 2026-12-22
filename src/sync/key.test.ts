import { describe, expect, it } from "vitest";
import { cleanKey, keyProblem, lockToken, newKey, saveKey, siteRepo, tokenFromKey, unlockToken } from "./key";
import type { FileStore } from "./github";

const token = "github_pat_" + "A1b2_".repeat(16);
const site = { owner: "me", repo: "ras" };

describe("login key", () => {
  it("makes strong keys that are never repeated", () => {
    const keys = Array.from({ length: 500 }, newKey);
    expect(new Set(keys).size).toBe(500);
    for (const k of keys) {
      expect(k).toMatch(/^([A-Z2-9]{4}-){3}[A-Z2-9]{4}$/);
      expect(keyProblem(k)).toBeNull();
    }
  });
  it("refuses short, misread and lazy keys", () => {
    expect(keyProblem("ankit123")).toMatch(/16/);
    expect(keyProblem("ABCD-EFGH-JKMN-PQR0")).toMatch(/never uses/);
    expect(keyProblem("AAAA-AAAA-AAAA-AAAA")).toMatch(/easy/);
  });
  it("opens only with the right key, and the file never shows the token", async () => {
    const key = newKey();
    const locked = await lockToken(token, key);
    expect(JSON.stringify(locked)).not.toContain(token);
    expect(JSON.stringify(locked)).not.toContain(cleanKey(key));
    expect(await unlockToken(locked, ` ${key.toLowerCase().replaceAll("-", " ")} `)).toBe(token);
    expect(await unlockToken(locked, newKey())).toBeNull();
  });
  it("set on one device, typed on another", async () => {
    let text = "";
    const store: FileStore = { read: async () => null, write: async (_p, t) => void (text = t), list: async () => [] };
    const key = newKey();
    await saveKey({ ...site, branch: "main", token }, key, store);
    const get = (async () => new Response(text)) as unknown as typeof fetch;
    expect(await tokenFromKey(key, site, get)).toEqual({ ok: true, token });
    expect(await tokenFromKey(newKey(), site, get)).toMatchObject({ ok: false, message: expect.stringMatching(/Wrong key/) });
    const none = (async () => new Response("{}", { status: 404 })) as unknown as typeof fetch;
    expect(await tokenFromKey(key, site, none)).toMatchObject({ ok: false, message: expect.stringMatching(/No key is set/) });
  });
  it("finds the site's repository from its address", () => {
    expect(siteRepo("some-one.github.io", "/study/")).toEqual({ owner: "some-one", repo: "study" });
    expect(siteRepo("localhost", "/")).toEqual({ owner: "total-upsc", repo: "ras" });
  });
});

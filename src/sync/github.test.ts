import { describe, expect, it } from "vitest";
import { ConflictError, githubStore } from "./github";

/** Minimal stand-in for the GitHub contents API (GET / PUT with sha check / dir listing). */
function fakeGitHub() {
  const files = new Map<string, { sha: string; b64: string }>();
  let n = 0;
  const calls: string[] = [];
  const fetcher = (async (url: string, init?: RequestInit) => {
    const path = decodeURIComponent(new URL(url).pathname.replace(/^\/repos\/me\/data\/contents\//, ""));
    calls.push(`${init?.method ?? "GET"} ${path}`);
    const auth = (init?.headers as Record<string, string>)?.Authorization;
    if (auth !== "Bearer t0k") return new Response(JSON.stringify({ message: "Bad credentials" }), { status: 401 });
    if ((init?.method ?? "GET") === "GET") {
      const f = files.get(path);
      if (f) return Response.json({ sha: f.sha, content: f.b64.replace(/(.{60})/g, "$1\n") });
      const kids = [...files.keys()].filter((k) => k.startsWith(path + "/"));
      if (kids.length) return Response.json(kids.map((k) => ({ name: k.slice(path.length + 1), type: "file" })));
      return new Response("{}", { status: 404 });
    }
    const body = JSON.parse(String(init!.body)) as { content: string; sha?: string };
    if ((files.get(path)?.sha ?? undefined) !== body.sha) return new Response(JSON.stringify({ message: "sha mismatch" }), { status: 409 });
    files.set(path, { sha: `s${++n}`, b64: body.content });
    return Response.json({}, { status: 201 });
  }) as typeof fetch;
  return { fetcher, files, calls };
}

const cfg = { owner: "me", repo: "data", branch: "main", token: "t0k" };

describe("github contents client", () => {
  it("round-trips unicode text and lists a folder", async () => {
    const gh = fakeGitHub();
    const store = githubStore(cfg, gh.fetcher);
    expect(await store.read("progress.json")).toBeNull();
    await store.write("attempts/2026-12.json", '{"t":"Guru Shikhar → 1,722 m · अरावली"}', null, "m");
    const f = await store.read("attempts/2026-12.json");
    expect(f?.text).toBe('{"t":"Guru Shikhar → 1,722 m · अरावली"}');
    expect(await store.list("attempts")).toEqual(["2026-12.json"]);
    expect(await store.list("nothing")).toEqual([]);
  });

  it("raises ConflictError on a stale sha", async () => {
    const gh = fakeGitHub();
    const store = githubStore(cfg, gh.fetcher);
    await store.write("p.json", "1", null, "m");
    await expect(store.write("p.json", "2", "wrong-sha", "m")).rejects.toBeInstanceOf(ConflictError);
  });

  it("explains a bad token", async () => {
    const gh = fakeGitHub();
    const store = githubStore({ ...cfg, token: "nope" }, gh.fetcher);
    await expect(store.read("p.json")).rejects.toThrow(/Token rejected/);
  });
});

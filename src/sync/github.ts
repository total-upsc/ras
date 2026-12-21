// Minimal GitHub "contents" client for a PRIVATE data repository.
// Each write sends the sha it was based on; GitHub refuses it (409) if the
// file changed meanwhile, which the sync engine handles by merging again.

export interface RemoteFile {
  sha: string;
  text: string;
}

/** What the sync engine needs from storage. A fake one is used in tests. */
export interface FileStore {
  read(path: string): Promise<RemoteFile | null>;
  /** sha = null creates the file. Throws ConflictError if the sha is stale. */
  write(path: string, text: string, sha: string | null, message: string): Promise<void>;
  /** file names directly inside a folder ([] if it does not exist) */
  list(dir: string): Promise<string[]>;
}

export interface GitHubSettings {
  owner: string;
  repo: string;
  branch: string;
  token: string;
}

export class ConflictError extends Error {}

export class GitHubError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

const toBase64 = (s: string) => {
  let bin = "";
  for (const b of new TextEncoder().encode(s)) bin += String.fromCharCode(b);
  return btoa(bin);
};

const fromBase64 = (s: string) => {
  const bin = atob(s.replace(/\n/g, ""));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
};

export function githubStore(cfg: GitHubSettings, fetcher: typeof fetch = fetch.bind(globalThis)): FileStore {
  const root = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/`;
  const headers = {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${cfg.token}`,
    "X-GitHub-Api-Version": "2022-11-28",
  };

  async function call(url: string, init?: RequestInit): Promise<Response> {
    try {
      return await fetcher(url, { cache: "no-store", ...init, headers: { ...headers, ...(init?.headers ?? {}) } });
    } catch {
      throw new GitHubError(0, "No internet connection");
    }
  }

  async function fail(res: Response): Promise<never> {
    let msg = res.statusText;
    try {
      msg = ((await res.json()) as { message?: string }).message ?? msg;
    } catch {
      /* not json */
    }
    if (res.status === 401) msg = "Token rejected (401). Make a new token in GitHub settings.";
    if (res.status === 404) msg = "Repository not found, or the token cannot see it (404).";
    throw new GitHubError(res.status, msg);
  }

  const ref = `?ref=${encodeURIComponent(cfg.branch)}`;

  return {
    async read(path) {
      const res = await call(root + path + ref);
      if (res.status === 404) return null;
      if (!res.ok) return fail(res);
      const body = (await res.json()) as { sha: string; content: string };
      return { sha: body.sha, text: fromBase64(body.content) };
    },

    async write(path, text, sha, message) {
      const res = await call(root + path, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, content: toBase64(text), branch: cfg.branch, ...(sha ? { sha } : {}) }),
      });
      if (res.status === 409 || res.status === 422) throw new ConflictError(`${path} changed on another device`);
      if (!res.ok) await fail(res);
    },

    async list(dir) {
      const res = await call(root + dir + ref);
      if (res.status === 404) return [];
      if (!res.ok) return fail(res);
      const body = (await res.json()) as Array<{ name: string; type: string }>;
      return Array.isArray(body) ? body.filter((f) => f.type === "file").map((f) => f.name) : [];
    },
  };
}

/** Check settings before saving them: can we see the repo and write to it? */
export async function checkRepo(cfg: GitHubSettings, fetcher: typeof fetch = fetch.bind(globalThis)) {
  const res = await fetcher(`https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}`, {
    headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${cfg.token}` },
    cache: "no-store",
  }).catch(() => null);
  if (!res) return { ok: false, message: "No internet connection." };
  if (res.status === 401) return { ok: false, message: "GitHub rejected this token." };
  if (res.status === 404) return { ok: false, message: "Repository not found, or the token has no access to it." };
  if (!res.ok) return { ok: false, message: `GitHub answered ${res.status}.` };
  const repo = (await res.json()) as { private: boolean; permissions?: { push?: boolean } };
  if (repo.permissions && !repo.permissions.push) return { ok: false, message: "The token can read but not write this repository." };
  return {
    ok: true,
    message: repo.private ? "Connected. The repository is private." : "Connected, but the repository is PUBLIC: anyone can see your results.",
  };
}

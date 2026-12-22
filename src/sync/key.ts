// Log in on any device by typing one key.
//
// The GitHub token is encrypted with the key and stored as key.json in the site's
// own repository. That file is public, so the key has to be long and random
// (80 bits): a short password could be guessed offline.

import { githubStore, type FileStore, type GitHubSettings } from "./github";

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no I, L, O, 0, 1: easy to misread
const LENGTH = 16;
const ITERATIONS = 600_000;
const FILE = "key.json";

export interface LockedToken {
  version: 1;
  iterations: number;
  salt: string;
  iv: string;
  data: string;
}

const b64 = (b: Uint8Array) => btoa(String.fromCharCode(...b));
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

/** Spaces, dashes and small letters do not matter when typing the key. */
export const cleanKey = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");
export const showKey = (s: string) => cleanKey(s).replace(/(.{4})(?=.)/g, "$1-");

export function keyProblem(s: string): string | null {
  const k = cleanKey(s);
  if (k.length !== LENGTH) return `The key has ${LENGTH} letters and numbers; you typed ${k.length}.`;
  if ([...k].some((c) => !ALPHABET.includes(c))) return "The key never uses I, L, O, 0 or 1. Check those letters.";
  if (new Set(k).size < 6) return "This key is too easy to guess.";
  return null;
}

export function newKey(): string {
  let out = "";
  while (out.length < LENGTH) {
    // drop values that would make some letters more likely than others
    for (const b of crypto.getRandomValues(new Uint8Array(32))) if (b < 248 && out.length < LENGTH) out += ALPHABET[b % ALPHABET.length];
  }
  return showKey(out);
}

async function cipherKey(key: string, salt: Uint8Array, iterations: number) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(cleanKey(key)), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

export async function lockToken(token: string, key: string): Promise<LockedToken> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await cipherKey(key, salt, ITERATIONS), new TextEncoder().encode(token));
  return { version: 1, iterations: ITERATIONS, salt: b64(salt), iv: b64(iv), data: b64(new Uint8Array(data)) };
}

/** The token, or null if the key is wrong. */
export async function unlockToken(locked: LockedToken, key: string): Promise<string | null> {
  try {
    const k = await cipherKey(key, unb64(locked.salt), locked.iterations);
    return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(locked.iv) }, k, unb64(locked.data)));
  } catch {
    return null;
  }
}

/** Where this site's code lives: owner.github.io/repo. */
export function siteRepo(host: string, path: string): { owner: string; repo: string } {
  const owner = /^([a-z0-9-]+)\.github\.io$/i.exec(host)?.[1];
  const repo = path.split("/").filter(Boolean)[0];
  return owner && repo ? { owner, repo } : { owner: "total-upsc", repo: "ras" };
}

export async function saveKey(cfg: GitHubSettings, key: string, store: FileStore = githubStore(cfg)): Promise<void> {
  const file = await store.read(FILE);
  await store.write(FILE, JSON.stringify(await lockToken(cfg.token, key), null, 1) + "\n", file?.sha ?? null, "Update login key");
}

export async function tokenFromKey(
  key: string,
  site: { owner: string; repo: string },
  fetcher: typeof fetch = fetch.bind(globalThis),
): Promise<{ ok: true; token: string } | { ok: false; message: string }> {
  const problem = keyProblem(key);
  if (problem) return { ok: false, message: problem };
  const res = await fetcher(`https://api.github.com/repos/${site.owner}/${site.repo}/contents/${FILE}`, {
    headers: { Accept: "application/vnd.github.raw+json" },
    cache: "no-store",
  }).catch(() => null);
  if (!res) return { ok: false, message: "No internet connection." };
  if (res.status === 404) return { ok: false, message: "No key is set yet. Set it once on the device that is already connected." };
  if (!res.ok) return { ok: false, message: `GitHub answered ${res.status}. Try again in a while.` };
  const token = await unlockToken((await res.json()) as LockedToken, key);
  return token ? { ok: true, token } : { ok: false, message: "Wrong key. Check it and try again." };
}

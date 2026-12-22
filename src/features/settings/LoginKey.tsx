import { useState } from "react";
import { keyProblem, newKey, saveKey, showKey, siteRepo } from "@/sync/key";
import type { GitHubSettings } from "@/sync/github";

const here = () => siteRepo(window.location.hostname, window.location.pathname);

/** On a connected device: choose the key that logs in every other device. */
export function SetLoginKey({ github }: { github: GitHubSettings }) {
  const [key, setKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const site = here();
  const sameRepo = site.owner.toLowerCase() === github.owner.toLowerCase() && site.repo.toLowerCase() === github.repo.toLowerCase();

  const save = async () => {
    const problem = keyProblem(key);
    if (problem) return setMsg({ ok: false, text: problem });
    setBusy(true);
    try {
      await saveKey(github, key);
      setKey(showKey(key));
      setMsg({ ok: true, text: "Saved. Type this key on any other device to log in. Keep a copy: it is not shown again." });
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : String(e) });
    }
    setBusy(false);
  };

  return (
    <section className="card stack">
      <h3>Login key</h3>
      {sameRepo ? (
        <>
          <p className="muted" style={{ margin: 0 }}>
            Set one key here. On any other phone or computer, type it once to log in. Treat it like a password.
          </p>
          <label className="field">
            <span>Your key</span>
            <input type="text" value={key} placeholder="XXXX-XXXX-XXXX-XXXX" autoComplete="off" spellCheck={false} onChange={(e) => setKey(e.target.value)} />
          </label>
          {msg && <div style={{ color: msg.ok ? "var(--good)" : "var(--bad)" }}>{msg.text}</div>}
          <div className="row">
            <button type="button" className="btn primary" disabled={busy || !key} onClick={() => void save()}>
              {busy ? "Saving…" : "Save key"}
            </button>
            <button
              type="button"
              className="btn"
              disabled={busy}
              onClick={() => {
                setKey(newKey());
                setMsg(null);
              }}
            >
              Make a new key
            </button>
          </div>
          <div className="faint">
            If someone else gets the key, delete the token on GitHub and connect with a new one. Changing the key alone is not enough.
          </div>
        </>
      ) : (
        <p className="muted" style={{ margin: 0 }}>
          The key works only when your data is saved in {site.owner}/{site.repo}. Use the QR code below instead.
        </p>
      )}
    </section>
  );
}

/** On a new device: type the key and you are in. */
export function KeyLogin({ busy, error, onLogin }: { busy: boolean; error: string | null; onLogin: (key: string) => void }) {
  const [key, setKey] = useState("");
  return (
    <form
      className="card stack"
      onSubmit={(e) => {
        e.preventDefault();
        if (key && !busy) onLogin(key);
      }}
    >
      <h3>Log in with your key</h3>
      <label className="field">
        <span>Key</span>
        <input
          type="text"
          value={key}
          placeholder="XXXX-XXXX-XXXX-XXXX"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          onChange={(e) => setKey(e.target.value)}
        />
      </label>
      {error && <div style={{ color: "var(--bad)" }}>{error}</div>}
      <div>
        <button type="submit" className="btn primary" disabled={busy || !key}>
          {busy ? "Logging in…" : "Log in"}
        </button>
      </div>
    </form>
  );
}

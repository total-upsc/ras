import { useState } from "react";
import { connectWithToken } from "@/sync/github";
import { clearLocal, setGitHub, syncNow, useStore } from "@/sync/store";

export default function Settings() {
  const github = useStore((s) => s.github);
  const sync = useStore((s) => s.sync);
  const device = useStore((s) => s.device);
  const counts = useStore(
    (s) => `${s.attempts.length} tests · ${Object.keys(s.progress.sections).length} sections · ${Object.keys(s.progress.cards).length} cards`,
  );
  const [token, setToken] = useState("");
  const [check, setCheck] = useState<{ ok: boolean; message: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const connect = async () => {
    setBusy(true);
    const res = await connectWithToken(token);
    setCheck(res);
    setBusy(false);
    if (res.ok) {
      setGitHub(res.settings);
      setToken("");
    }
  };

  return (
    <div className="stack" style={{ maxWidth: 720 }}>
      <div>
        <div className="eyebrow">Settings</div>
        <h1>Sync across devices</h1>
        <p className="muted">
          Results and learning progress are saved in this browser first, so the app works offline. Connect a <strong>private</strong> GitHub repository and
          every device you connect reads and writes the same files there.
        </p>
      </div>

      <section className="card stack">
        <div className="row">
          <span className={`sync-dot ${sync.status}`} />
          <strong>{github ? `${github.owner}/${github.repo}` : "Not connected"}</strong>
          <span className="spacer" />
          {github && (
            <button type="button" className="btn small" onClick={() => void syncNow()} disabled={sync.status === "syncing"}>
              Sync now
            </button>
          )}
        </div>
        {sync.at && <div className="faint">Last synced {new Date(sync.at).toLocaleString()}</div>}
        {sync.error && <div style={{ color: "var(--bad)" }}>{sync.error}</div>}
        <div className="faint">
          This device: <strong>{device}</strong> · stored here: {counts}
        </div>
      </section>

      <section className="card stack">
        <h3>Connect</h3>
        <ol className="muted" style={{ margin: 0, paddingLeft: 20 }}>
          <li>
            On GitHub, create a <strong>private</strong> repository for your data (any name, e.g. <code>ras-prep-data</code>), ticking "Add a README" so it is
            not empty.
          </li>
          <li>
            Settings → Developer settings → Personal access tokens → <strong>Fine-grained tokens</strong> → Generate. Repository access:{" "}
            <em>Only select repositories</em> → that repo. Permissions: <strong>Contents: Read and write</strong>. Nothing else.
          </li>
          <li>Paste the token below on each device once. The app finds the repository by itself. The token stays in this browser only.</li>
        </ol>
        <label className="field">
          <span>Fine-grained token</span>
          <input
            type="password"
            value={token}
            placeholder="github_pat_…"
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => setToken(e.target.value.trim())}
            onKeyDown={(e) => e.key === "Enter" && token && !busy && void connect()}
          />
        </label>
        {check && <div style={{ color: check.ok ? "var(--good)" : "var(--bad)" }}>{check.message}</div>}
        <div className="row">
          <button type="button" className="btn primary" disabled={busy || !token} onClick={() => void connect()}>
            {busy ? "Checking…" : github ? "Replace token" : "Connect & sync"}
          </button>
          {github && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (confirm("Disconnect this device? Your data stays on GitHub and in this browser.")) {
                  setGitHub(null);
                  setCheck(null);
                }
              }}
            >
              Disconnect
            </button>
          )}
        </div>
      </section>

      <section className="card stack">
        <h3>This device</h3>
        <p className="faint" style={{ margin: 0 }}>
          Removes results and progress from this browser only. If sync is on, the next sync brings everything back from GitHub.
        </p>
        <div>
          <button type="button" className="btn" onClick={() => confirm("Clear this device's copy?") && clearLocal()}>
            Clear this device
          </button>
        </div>
      </section>
    </div>
  );
}

import { useState } from "react";
import { checkRepo, type GitHubSettings } from "@/sync/github";
import { clearLocal, setGitHub, syncNow, useStore } from "@/sync/store";

const EMPTY: GitHubSettings = { owner: "", repo: "ras-prep-data", branch: "main", token: "" };

export default function Settings() {
  const github = useStore((s) => s.github);
  const sync = useStore((s) => s.sync);
  const device = useStore((s) => s.device);
  const counts = useStore(
    (s) => `${s.attempts.length} tests · ${Object.keys(s.progress.sections).length} sections · ${Object.keys(s.progress.cards).length} cards`,
  );
  const [form, setForm] = useState<GitHubSettings>(github ?? EMPTY);
  const [check, setCheck] = useState<{ ok: boolean; message: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const field = (k: keyof GitHubSettings, label: string, type = "text", placeholder = "") => (
    <label className="field">
      <span>{label}</span>
      <input
        type={type}
        value={form[k]}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => setForm({ ...form, [k]: e.target.value.trim() })}
      />
    </label>
  );

  const connect = async () => {
    setBusy(true);
    const res = await checkRepo(form);
    setCheck(res);
    setBusy(false);
    if (res.ok) setGitHub(form);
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
            On GitHub, create a new <strong>private</strong> repository, e.g. <code>ras-prep-data</code>, ticking "Add a README" so it is not empty.
          </li>
          <li>
            Settings → Developer settings → Personal access tokens → <strong>Fine-grained tokens</strong> → Generate. Repository access:{" "}
            <em>Only select repositories</em> → that repo. Permissions: <strong>Contents: Read and write</strong>. Nothing else.
          </li>
          <li>Paste it below on each device once. The token stays in this browser only; it is never put in the code.</li>
        </ol>
        <div className="grid grid-2">
          {field("owner", "GitHub username", "text", "your-username")}
          {field("repo", "Repository")}
          {field("branch", "Branch")}
          {field("token", "Fine-grained token", "password", "github_pat_…")}
        </div>
        {check && <div style={{ color: check.ok ? "var(--good)" : "var(--bad)" }}>{check.message}</div>}
        <div className="row">
          <button type="button" className="btn primary" disabled={busy || !form.owner || !form.repo || !form.token} onClick={() => void connect()}>
            {busy ? "Checking…" : github ? "Save & reconnect" : "Connect & sync"}
          </button>
          {github && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (confirm("Disconnect this device? Your data stays on GitHub and in this browser.")) {
                  setGitHub(null);
                  setForm(EMPTY);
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

import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { connectWithToken } from "@/sync/github";
import { linkToken } from "@/sync/link";
import { clearLocal, setGitHub, syncNow, useStore } from "@/sync/store";
import { ConnectPhone } from "./ConnectPhone";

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

  // Opened from a scanned QR code: take the token and wipe it from the address at once.
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [scanned, setScanned] = useState<string | null>(null);
  useEffect(() => {
    if (!params.has("connect")) return;
    setScanned(linkToken(params));
    navigate("/settings", { replace: true });
  }, [params, navigate]);

  const connect = async (value: string) => {
    setBusy(true);
    const res = await connectWithToken(value);
    setCheck(res);
    setBusy(false);
    if (res.ok) {
      setGitHub(res.settings);
      setToken("");
      setScanned(null);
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

      {scanned && (
        <section className="card stack">
          <h3>Connect this device?</h3>
          <p className="muted" style={{ margin: 0 }}>
            Tap once to bring your results and progress here. Only continue if you scanned the code from your own screen.
          </p>
          {check && !check.ok && <div style={{ color: "var(--bad)" }}>{check.message}</div>}
          <div className="row">
            <button type="button" className="btn primary" disabled={busy} onClick={() => void connect(scanned)}>
              {busy ? "Connecting…" : "Connect"}
            </button>
            <button type="button" className="btn" disabled={busy} onClick={() => setScanned(null)}>
              Cancel
            </button>
          </div>
        </section>
      )}

      {github && !scanned && <ConnectPhone token={github.token} />}

      <section className="card stack">
        <h3>{github ? "Change token" : "Connect"}</h3>
        {!github && (
          <p style={{ margin: 0 }}>
            <strong>Already connected on another device?</strong> Open Settings there, press "Show QR code" and scan it with this one. No token needed.
          </p>
        )}
        <ol className="muted" style={{ margin: 0, paddingLeft: 20 }}>
          <li>
            On GitHub, create a <strong>private</strong> repository for your data (any name, e.g. <code>ras-prep-data</code>), ticking "Add a README" so it is
            not empty.
          </li>
          <li>
            Settings → Developer settings → Personal access tokens → <strong>Fine-grained tokens</strong> → Generate. Repository access:{" "}
            <em>Only select repositories</em> → that repo. Permissions: <strong>Contents: Read and write</strong>. Nothing else.
          </li>
          <li>Paste the token below, on your first device only. The app finds the repository by itself. Connect other devices with the QR code.</li>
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
            onKeyDown={(e) => e.key === "Enter" && token && !busy && void connect(token)}
          />
        </label>
        {check && !scanned && <div style={{ color: check.ok ? "var(--good)" : "var(--bad)" }}>{check.message}</div>}
        <div className="row">
          <button type="button" className="btn primary" disabled={busy || !token} onClick={() => void connect(token)}>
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

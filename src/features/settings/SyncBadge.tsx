import { Link } from "react-router-dom";
import { useStore } from "@/sync/store";

const TEXT = { off: "Not synced", idle: "Sync ready", syncing: "Syncing…", ok: "Synced", error: "Sync failed" } as const;

export function SyncBadge() {
  const sync = useStore((s) => s.sync);
  const title = sync.error ?? (sync.at ? `Last sync ${new Date(sync.at).toLocaleString()}` : "Set up sync in Settings");
  return (
    <Link to="/settings" className="row faint" style={{ textDecoration: "none", gap: 6 }} title={title}>
      <span className={`sync-dot ${sync.status}`} />
      <span className="sync-text">{TEXT[sync.status]}</span>
    </Link>
  );
}

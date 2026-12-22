import { useEffect, useMemo, useState } from "react";
import qrcode from "qrcode-generator";
import { deviceLink } from "@/sync/link";

const QUIET = 4;

/** On a connected device: a QR code that connects a phone in one scan. Hides itself after a minute. */
export function ConnectPhone({ token }: { token: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setOpen(false), 60_000);
    return () => clearTimeout(t);
  }, [open]);

  const qr = useMemo(() => {
    if (!open) return null;
    const code = qrcode(0, "M");
    code.addData(deviceLink(window.location.origin + window.location.pathname, token));
    code.make();
    const n = code.getModuleCount();
    let d = "";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (code.isDark(r, c)) d += `M${c + QUIET},${r + QUIET}h1v1h-1z`;
    return { d, size: n + QUIET * 2 };
  }, [open, token]);

  return (
    <section className="card stack">
      <h3>Connect your phone</h3>
      <p className="muted" style={{ margin: 0 }}>
        Scan once with the phone camera and tap Connect. After that it syncs by itself.
      </p>
      {qr && (
        <>
          <svg
            viewBox={`0 0 ${qr.size} ${qr.size}`}
            role="img"
            aria-label="QR code to connect your phone"
            shapeRendering="crispEdges"
            style={{ width: "100%", maxWidth: 320, borderRadius: 8 }}
          >
            <rect width={qr.size} height={qr.size} fill="#fff" />
            <path d={qr.d} fill="#000" />
          </svg>
          <div className="faint">This code works like a password: do not share a photo of it. It hides after 1 minute.</div>
        </>
      )}
      <div>
        <button type="button" className={`btn${open ? "" : " primary"}`} onClick={() => setOpen(!open)}>
          {open ? "Hide code" : "Show QR code"}
        </button>
      </div>
    </section>
  );
}

import { useState } from "react";
import type { Block } from "@/domain/types";
import { Diagram } from "@/features/diagrams/registry";
import { Cover, RecallText } from "./Recall";

const TONE = {
  key: { label: "Key", cls: "info" },
  trap: { label: "Exam trap", cls: "bad" },
  fix: { label: "Correction", cls: "warn" },
  update: { label: "Update", cls: "good" },
} as const;

/** One block of a lesson. With `recall` on, its key words, numbers and table cells are covered. */
export function BlockView({ block, recall = false }: { block: Block; recall?: boolean }) {
  const show = (t: string) => (recall ? <RecallText text={t} /> : t);
  switch (block.type) {
    case "text":
      return <p>{show(block.text)}</p>;
    case "points":
      return (
        <div>
          {block.title && <h4 style={{ marginBottom: 6 }}>{block.title}</h4>}
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {block.items.map((t) => (
              <li key={t} style={{ marginBottom: 4 }}>
                {show(t)}
              </li>
            ))}
          </ul>
        </div>
      );
    case "callout": {
      const t = TONE[block.tone];
      return (
        <aside className="card" style={{ boxShadow: "none", background: `var(--${t.cls}-soft)`, borderColor: "transparent" }}>
          <div className="row" style={{ marginBottom: 4 }}>
            <span className={`chip ${t.cls}`}>{t.label}</span>
            <strong>{block.title}</strong>
          </div>
          <div>{show(block.text)}</div>
        </aside>
      );
    }
    case "mnemonic":
      return <Mnemonic block={block} recall={recall} />;
    case "table":
      return (
        <div>
          {block.title && <h4 style={{ marginBottom: 6 }}>{block.title}</h4>}
          <div className="table-wrap card" style={{ padding: 0, boxShadow: "none" }}>
            <table className="data">
              <thead>
                <tr>
                  {block.head.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j} style={j === 0 ? { fontWeight: 600 } : undefined}>
                        {recall && j > 0 && c.length > 1 ? <Cover text={c} /> : c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case "diagram":
      return (
        <div>
          <Diagram id={block.diagram} props={block.props} />
          {block.caption && (
            <p className="faint" style={{ margin: "4px 2px 0" }}>
              {block.caption}
            </p>
          )}
        </div>
      );
  }
}

function Mnemonic({ block, recall }: { block: Extract<Block, { type: "mnemonic" }>; recall: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setOpen((o) => !o)}
      className="card"
      style={{ textAlign: "left", width: "100%", cursor: "pointer", background: "var(--accent-soft)", borderColor: "transparent", boxShadow: "none" }}
      aria-expanded={open}
    >
      <div className="row">
        <span className="chip" style={{ background: "var(--accent)", color: "var(--accent-ink)" }}>
          Memory trick
        </span>
        <strong>{block.title}</strong>
        <span className="spacer" />
        <span className="faint">{open ? "hide" : "tap to open"}</span>
      </div>
      {(open || !recall) && <div style={{ marginTop: 6 }}>{block.text}</div>}
      {open && (
        <ul style={{ margin: "8px 0 0", paddingLeft: 20 }}>
          {block.expand.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
    </button>
  );
}

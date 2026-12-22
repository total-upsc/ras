import { useState } from "react";
import { maskPieces } from "./mask";

/** A covered word or cell: tap to look, tap again to cover it. */
export function Cover({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button type="button" className={`cover${open ? " open" : ""}`} onClick={() => setOpen((o) => !o)} aria-label={open ? text : "Hidden - tap to reveal"}>
      {text}
    </button>
  );
}

/** A line of notes with its key words and numbers covered. */
export function RecallText({ text }: { text: string }) {
  return <>{maskPieces(text).map((p, i) => (p.hidden ? <Cover key={i} text={p.text} /> : <span key={i}>{p.text}</span>))}</>;
}

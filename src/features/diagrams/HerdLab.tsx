import { useState } from "react";
import { DiagramFrame, PickChips, type DiagramProps } from "./Frame";

// lakh animals in Rajasthan, livestock census 2012 and 2019
const HERD = {
  goat: { name: "Goat", was: 216.7, now: 208.4, place: "1st in India. Most in BARMER." },
  cattle: { name: "Cattle", was: 133.2, now: 139.4, place: "6th in India. Most in BIKANER." },
  buffalo: { name: "Buffalo", was: 129.8, now: 136.9, place: "2nd in India. Most in JAIPUR." },
  sheep: { name: "Sheep", was: 90.8, now: 79.0, place: "4th in India. Most in BARMER." },
  camel: { name: "Camel", was: 3.26, now: 2.13, place: "1st in India. Most in JAISALMER. Machines took its work." },
  donkey: { name: "Donkey", was: 0.81, now: 0.23, place: "1st in India. The BIGGEST fall in percent." },
  pig: { name: "Pig", was: 2.38, now: 1.55, place: "Most in JAIPUR." },
} as const;
type Kind = keyof typeof HERD;
const KINDS = Object.keys(HERD) as Kind[];

/** First say whether the herd grew or fell, then see both counts. */
export default function HerdLab(_: DiagramProps) {
  const [kind, setKind] = useState<Kind>("goat");
  const [said, setSaid] = useState<Partial<Record<Kind, boolean>>>({});
  const h = HERD[kind];
  const change = Math.round(((h.now - h.was) / h.was) * 100);
  const answer = said[kind];
  const open = answer !== undefined;
  const top = Math.max(h.was, h.now);
  const right = KINDS.filter((k) => said[k] !== undefined && said[k] === HERD[k].now > HERD[k].was).length;
  const done = KINDS.every((k) => said[k] !== undefined);
  return (
    <DiagramFrame
      title="Did the herd grow?"
      controls={
        <button type="button" className="btn small" onClick={() => setSaid({})}>
          Start again
        </button>
      }
      info={
        open ? (
          <span>
            <span className={`chip ${answer === change > 0 ? "good" : "bad"}`}>{answer === change > 0 ? "Right" : "No"}</span>{" "}
            <strong>
              {h.name} {change > 0 ? "grew" : "fell"} by about {Math.abs(change)}%.
            </strong>{" "}
            {h.place} {done && `You got ${right} of ${KINDS.length}.`}
          </span>
        ) : (
          <div className="row">
            <strong>{h.name}, 2012 to 2019?</strong>
            <button type="button" className="btn small primary" onClick={() => setSaid({ ...said, [kind]: true })}>
              Grew
            </button>
            <button type="button" className="btn small primary" onClick={() => setSaid({ ...said, [kind]: false })}>
              Fell
            </button>
          </div>
        )
      }
    >
      <PickChips items={KINDS.map((k) => [k, HERD[k].name])} value={kind} onPick={(k) => k && setKind(k)} />
      <div className="stack" style={{ margin: "14px 0" }}>
        {(
          [
            ["2012", h.was, "var(--ink-3)"],
            ["2019", h.now, change > 0 ? "var(--good)" : "var(--bad)"],
          ] as const
        ).map(([year, n, color]) => {
          const shown = open || year === "2012";
          return (
            <div key={year} style={{ display: "grid", gridTemplateColumns: "44px 1fr 84px", alignItems: "center", gap: 8 }}>
              <strong>{year}</strong>
              <span style={{ height: 26, borderRadius: 6, background: "var(--surface-2)", overflow: "hidden" }}>
                <span style={{ display: "block", height: "100%", width: shown ? `${(n / top) * 100}%` : 0, background: color, transition: "width 0.6s" }} />
              </span>
              <span style={{ textAlign: "right" }}>{shown ? `${n < 10 ? n : Math.round(n)} lakh` : "?"}</span>
            </div>
          );
        })}
      </div>
    </DiagramFrame>
  );
}

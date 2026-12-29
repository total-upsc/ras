import { useState } from "react";
import { DiagramFrame, PickChips, type DiagramProps } from "./Frame";

// Census 2011, percent of all people (literacy: of people aged 7 and over)
const FACTS = {
  work: { label: "Workers", raj: 43.6, india: 39.8, note: "More people work in Rajasthan, mostly on farms. RAS 2021." },
  town: { label: "In towns", raj: 24.87, india: 31.15, note: "Rajasthan is more rural. RAS 2018." },
  read: { label: "Can read", raj: 66.1, india: 73.0, note: "Rajasthan is lower, mostly because of women: 52.1%." },
  st: { label: "Tribes (ST)", raj: 13.48, india: 8.6, note: "Rajasthan has a larger tribal share." },
  sc: { label: "Castes (SC)", raj: 17.83, india: 16.6, note: "Close to India." },
} as const;
type Fact = keyof typeof FACTS;

function Crowd({ name, n, color }: { name: string; n: number; color: string }) {
  const full = Math.round(n);
  return (
    <div style={{ minWidth: 0 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <strong>{name}</strong>
        <strong>{n}%</strong>
      </div>
      <svg viewBox="0 0 200 200" role="img" aria-label={`${name}: ${full} of 100 people`}>
        {Array.from({ length: 100 }, (_x, i) => (
          <circle
            key={i}
            cx={10 + (i % 10) * 20}
            cy={10 + Math.floor(i / 10) * 20}
            r="7.5"
            fill={i < full ? color : "var(--surface-2)"}
            stroke={i < full ? color : "var(--line)"}
            style={{ transition: "fill 0.4s" }}
          />
        ))}
      </svg>
    </div>
  );
}

/** One hundred people of Rajasthan next to one hundred people of India. */
export default function HundredPeople(_: DiagramProps) {
  const [fact, setFact] = useState<Fact>("work");
  const f = FACTS[fact];
  const more = f.raj > f.india;
  return (
    <DiagramFrame
      title="Out of 100 people"
      info={
        <span>
          <strong>
            {f.label}: India {f.india}%, Rajasthan {f.raj}%.
          </strong>{" "}
          {f.note}
        </span>
      }
    >
      <PickChips items={(Object.keys(FACTS) as Fact[]).map((k) => [k, FACTS[k].label])} value={fact} onPick={(k) => k && setFact(k)} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, margin: "14px auto 4px", maxWidth: 520 }}>
        <Crowd name="India" n={f.india} color="var(--ink-3)" />
        <Crowd name="Rajasthan" n={f.raj} color={more ? "var(--good)" : "var(--accent)"} />
      </div>
    </DiagramFrame>
  );
}

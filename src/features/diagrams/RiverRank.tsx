import { useState } from "react";
import { DiagramFrame, Seg, usePhone, type DiagramProps } from "./Frame";

type Measure = "total" | "inside" | "catch" | "sub";
const RIVERS = ["Luni", "Chambal", "Mahi", "Banas"] as const;
type River = (typeof RIVERS)[number];
const DATA: Record<Measure, { name: string; short: string; unit: string; val: Record<River, number>; show?: Partial<Record<River, string>>; tip: string }> = {
  total: { name: "Total length", short: "Length", unit: "km", val: { Chambal: 1051, Mahi: 576, Banas: 512, Luni: 495 }, tip: "CH-M-B-L." },
  inside: {
    name: "Length in Rajasthan",
    short: "Inside",
    unit: "km",
    val: { Banas: 512, Luni: 340, Chambal: 322, Mahi: 171 },
    show: { Luni: "330-350" },
    tip: "The Banas jumps to first: all of it is ours.",
  },
  catch: {
    name: "Catchment in Rajasthan",
    short: "Area",
    unit: "km²",
    val: { Banas: 45800, Luni: 37000, Chambal: 31000, Mahi: 16000 },
    tip: "Approximate. Same order as length inside: B-L-C-M.",
  },
  sub: {
    name: "Sub-basins",
    short: "Basins",
    unit: "",
    val: { Luni: 12, Banas: 10, Chambal: 8, Mahi: 6 },
    show: { Chambal: "7-8" },
    tip: "Only here the Luni is first.",
  },
};
const COLOR: Record<River, string> = { Chambal: "#2f86c7", Banas: "#3f9d6b", Luni: "#d9772b", Mahi: "#a35fb0" };

/** Put the four big rivers in order; the order changes with the measure. */
export default function RiverRank(_: DiagramProps) {
  const phone = usePhone();
  const [m, setM] = useState<Measure>("total");
  const [done, setDone] = useState<River[]>([]);
  const [miss, setMiss] = useState(0);
  const [wrong, setWrong] = useState<River | null>(null);
  const x = DATA[m];
  const order = [...RIVERS].sort((a, b) => x.val[b] - x.val[a]);
  const max = x.val[order[0]!];
  const reset = (k: Measure) => {
    setM(k);
    setDone([]);
    setMiss(0);
    setWrong(null);
  };
  const tap = (r: River) => {
    if (r === order[done.length]) {
      setDone([...done, r]);
      setWrong(null);
    } else {
      setWrong(r);
      setMiss(miss + 1);
    }
  };
  const over = done.length === 4;
  return (
    <DiagramFrame
      title={`Rank the rivers: ${x.name.toLowerCase()}`}
      info={
        over ? (
          <div className="row">
            <span className={`chip ${miss ? "" : "good"}`}>{miss ? `${miss} wrong ${miss === 1 ? "tap" : "taps"}` : "Perfect"}</span>
            <strong>{x.tip}</strong>
            <button type="button" className="btn small" onClick={() => reset(m)}>
              Again
            </button>
          </div>
        ) : wrong ? (
          <span>
            <strong>Not the {wrong} yet.</strong> Something is bigger.
          </span>
        ) : (
          <span className="muted">{done.length ? "Which one is next?" : "Tap the biggest first."}</span>
        )
      }
    >
      <div className="row" style={{ marginBottom: 10 }}>
        <Seg<Measure>
          label="Measure"
          value={m}
          onChange={reset}
          options={(Object.keys(DATA) as Measure[]).map((k) => [k, phone ? DATA[k].short : DATA[k].name])}
        />
      </div>
      <div className="stack" style={{ gap: 8 }}>
        {[0, 1, 2, 3].map((i) => {
          const r = done[i];
          return (
            <div key={i} className="row" style={{ flexWrap: "nowrap", gap: 8 }}>
              <strong style={{ width: 16 }}>{i + 1}</strong>
              <div style={{ flex: 1, height: 34, borderRadius: 8, background: "var(--surface-2)", overflow: "hidden", position: "relative" }}>
                {r && <div style={{ width: `${(x.val[r] / max) * 100}%`, height: "100%", background: COLOR[r], opacity: 0.75, borderRadius: 8 }} />}
                {r && (
                  <span style={{ position: "absolute", left: 10, top: 6, fontWeight: 700 }}>
                    {r} {x.show?.[r] ?? x.val[r].toLocaleString("en-IN")} {x.unit}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {!over && (
        <div className="row" style={{ gap: 8, marginTop: 12 }}>
          {RIVERS.filter((r) => !done.includes(r)).map((r) => (
            <button
              key={r}
              type="button"
              className="btn small"
              style={wrong === r ? { borderColor: "var(--bad)", color: "var(--bad)" } : undefined}
              onClick={() => tap(r)}
            >
              {r}
            </button>
          ))}
        </div>
      )}
    </DiagramFrame>
  );
}

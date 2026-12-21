import { useMemo, useState } from "react";
import { DiagramFrame, type DiagramProps } from "./Frame";

const RUNGS = [
  { id: "aravalli", name: "Aravalli range", era: "Pre-Cambrian", when: "older than 541 Ma", gt: "G", color: "var(--aravalli)" },
  { id: "hadoti", name: "Hadoti plateau", era: "Cretaceous", when: "145-66 Ma", gt: "G", color: "var(--hadoti)" },
  { id: "thar", name: "Thar desert", era: "Tertiary", when: "66-2.6 Ma", gt: "T", color: "var(--thar)" },
  { id: "plain", name: "Eastern plain", era: "Pleistocene", when: "2.6 Ma-12,000 yrs", gt: "T", color: "var(--plain)" },
] as const;

type Id = (typeof RUNGS)[number]["id"];
const shuffle = <T,>(a: readonly T[]) => [...a].sort(() => Math.random() - 0.5);

/** Put the 4 regions in age order by tapping. Shows the solved ladder after. */
export default function AgeLadder({ props }: DiagramProps) {
  const solvedView = props?.solved === true;
  const [pool, setPool] = useState<Id[]>(() => shuffle(RUNGS.map((r) => r.id)));
  const [placed, setPlaced] = useState<Id[]>(solvedView ? RUNGS.map((r) => r.id) : []);
  const done = placed.length === 4;
  const correct = done && placed.every((id, i) => RUNGS[i]!.id === id);
  const byId = useMemo(() => Object.fromEntries(RUNGS.map((r) => [r.id, r])), []);

  const reset = () => {
    setPool(shuffle(RUNGS.map((r) => r.id)));
    setPlaced([]);
  };

  return (
    <DiagramFrame
      title="Age ladder: oldest → newest"
      hint={done ? undefined : "Tap the OLDEST region first"}
      controls={
        !solvedView && (
          <button type="button" className="btn small" onClick={reset}>
            Shuffle again
          </button>
        )
      }
      info={
        done ? (
          correct ? (
            <span>
              <span className="chip good">Correct</span> <strong>Aaj Hum Thar Padhenge</strong> - Aravalli, Hadoti, Thar, Plain. Both G (old rock) come before
              both T (sea bed / alluvium).
            </span>
          ) : (
            <span>
              <span className="chip bad">Not yet</span> Red rungs are out of place. Hint: G is older than T, and the Aravalli is the oldest of all.
            </span>
          )
        ) : (
          <span className="muted">Placed {placed.length} of 4.</span>
        )
      }
    >
      <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
        {[0, 1, 2, 3].map((i) => {
          const id = placed[i];
          const r = id ? byId[id]! : null;
          const wrong = done && !correct && RUNGS[i]!.id !== id;
          return (
            <li
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 12px",
                borderRadius: 10,
                border: `2px ${r ? "solid" : "dashed"} ${wrong ? "var(--bad)" : r ? r.color : "var(--line)"}`,
                background: r ? "var(--surface-2)" : "transparent",
                minHeight: 52,
              }}
            >
              <span className="eyebrow" style={{ width: 64 }}>
                {i === 0 ? "Oldest" : i === 3 ? "Newest" : `#${i + 1}`}
              </span>
              {r && (
                <>
                  <span style={{ width: 12, height: 28, borderRadius: 4, background: r.color }} />
                  <strong>{r.name}</strong>
                  <span className={`chip ${r.gt === "G" ? "warn" : "info"}`}>{r.gt}</span>
                  {(done || solvedView) && (
                    <span className="muted" style={{ marginLeft: "auto" }}>
                      {r.era} · {r.when}
                    </span>
                  )}
                </>
              )}
            </li>
          );
        })}
      </ol>
      {!done && (
        <div className="row" style={{ marginTop: 12 }}>
          {pool
            .filter((id) => !placed.includes(id))
            .map((id) => (
              <button key={id} type="button" className="btn" onClick={() => setPlaced((p) => [...p, id])}>
                {byId[id]!.name}
              </button>
            ))}
          {placed.length > 0 && (
            <button type="button" className="btn small" onClick={() => setPlaced((p) => p.slice(0, -1))}>
              Undo
            </button>
          )}
        </div>
      )}
    </DiagramFrame>
  );
}

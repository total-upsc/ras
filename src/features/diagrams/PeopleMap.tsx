import { useState } from "react";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { MEASURES, MEASURE_IDS, placeOf, ranked, show, type Measure } from "@/content/geo/measures";
import { PEOPLE } from "@/content/geo/people";
import { DiagramFrame, PickChips, usePhone, type DiagramProps } from "./Frame";

const find = (map: string) => PEOPLE.find((p) => (p.map ?? p.name) === map);

/** Census 2011 on the district map: darker means more. */
export default function PeopleMap({ props }: DiagramProps) {
  const phone = usePhone();
  const [m, setM] = useState<Measure>((props?.measure as Measure) ?? "people");
  const [at, setAt] = useState<string | null>(null);
  const order = ranked(m);
  // shade by place, so one very large value does not make all others pale
  const shade = (map: string) => {
    const p = find(map);
    if (!p) return "var(--land)";
    const part = 1 - (placeOf(p, m) - 1) / (PEOPLE.length - 1);
    return `color-mix(in srgb, #c4442e ${Math.round(8 + part * 88)}%, #f3dcae)`;
  };
  const cur = at ? find(at) : undefined;
  const mark = RAJ_DISTRICTS.find((d) => d.name === at);
  const size = phone ? 25 : 15;
  const text = cur ? `${cur.name} ${m === "density" ? cur.density : show(cur, m)}` : "";
  const half = text.length * size * 0.3;
  const top = order[0]!;
  const low = order[order.length - 1]!;
  return (
    <DiagramFrame
      title="Census 2011 by district"
      info={
        cur ? (
          <span>
            <strong>
              {cur.name}: {show(cur, m)}.
            </strong>{" "}
            Place {placeOf(cur, m)} of {PEOPLE.length}. State: {MEASURES[m].state}.
          </span>
        ) : (
          <span>
            <strong>
              Highest {top.name} {show(top, m)}, lowest {low.name} {show(low, m)}.
            </strong>{" "}
            State: {MEASURES[m].state}.
          </span>
        )
      }
    >
      <PickChips items={MEASURE_IDS.map((k) => [k, MEASURES[k].label])} value={m} onPick={(k) => k && setM(k)} />
      <svg
        viewBox={`0 0 ${RAJ_FRAME.width} ${RAJ_FRAME.height}`}
        role="img"
        aria-label={`Map of ${MEASURES[m].label}`}
        style={{ maxHeight: 500, marginTop: 8 }}
      >
        {RAJ_DISTRICTS.map((d) => (
          <path
            key={d.name}
            d={d.d}
            className="hot"
            fill={shade(d.name)}
            stroke={at === d.name ? "var(--ink)" : "var(--surface)"}
            strokeWidth={at === d.name ? 3 : 1}
            onClick={() => setAt(at === d.name ? null : d.name)}
          >
            <title>{find(d.name)?.name ?? d.name}</title>
          </path>
        ))}
        {!phone &&
          RAJ_DISTRICTS.filter((d) => d.name !== at).map((d) => (
            <text key={d.name} x={d.cx} y={d.cy + 3} textAnchor="middle" className="svg-label" pointerEvents="none" style={{ fontSize: 9.5, strokeWidth: 2.5 }}>
              {find(d.name)?.name ?? d.name}
            </text>
          ))}
        {mark && (
          <text
            x={Math.max(half + 6, Math.min(RAJ_FRAME.width - half - 6, mark.cx))}
            y={mark.cy + 5}
            textAnchor="middle"
            className="svg-label"
            pointerEvents="none"
            style={{ fontSize: size, strokeWidth: 5 }}
          >
            {text}
          </text>
        )}
      </svg>
      <div className="row muted" style={{ marginTop: 6 }}>
        <span>Low</span>
        <span style={{ flex: 1, height: 10, borderRadius: 5, background: "linear-gradient(90deg, #f3dcae, #c4442e)" }} />
        <span>High</span>
      </div>
      <div className="muted" style={{ marginTop: 6 }}>
        Pratapgarh is not on this old map: {show(find("Pratapgarh")!, m)}, place {placeOf(find("Pratapgarh")!, m)}.
      </div>
    </DiagramFrame>
  );
}

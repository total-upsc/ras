import { useState } from "react";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import type { SoilSystem, SoilZone } from "@/content/geo/soils";
import { DiagramFrame, PickChips, Seg, usePhone } from "./Frame";
import { shuffle } from "./SortGame";

const MODERN: Record<string, string> = {
  Ganganagar: "Sri Ganganagar",
  Jhunjhunun: "Jhunjhunu",
  Jalor: "Jalore",
  Dhaulpur: "Dholpur",
  Chittaurgarh: "Chittorgarh",
};
const nameOf = (d: string) => MODERN[d] ?? d;
const has = (z: SoilZone, d: string) => z.districts.includes(d) || !!z.also?.includes(d);
const zonesOf = (s: SoilSystem, d: string) => s.zones.filter((z) => has(z, d));

interface Ask {
  district: string;
  right: string;
  options: string[];
}
// only districts with one soil are asked, so there is always one right answer
const makeAsk = (s: SoilSystem, not?: string): Ask => {
  const { zones, skip, facts } = s;
  if (s.askFacts && facts) {
    const [district, right] = shuffle(Object.entries(facts).filter(([d]) => d !== not))[0]!;
    const wrong = shuffle([...new Set(Object.values(facts))].filter((f) => f !== right)).slice(0, 3);
    return { district, right, options: shuffle([right, ...wrong]) };
  }
  const pool = RAJ_DISTRICTS.map((d) => d.name).filter((d) => d !== not && !skip?.includes(d) && zonesOf(s, d).length === 1);
  const district = shuffle(pool)[0]!;
  const right = zonesOf(s, district)[0]!.name;
  const wrong = shuffle(zones.map((z) => z.name).filter((n) => n !== right)).slice(0, 3);
  return { district, right, options: shuffle([right, ...wrong]) };
};

/** District maps with coloured groups. Tap a group to see its districts, or a district to see its groups. */
export default function ZoneMap({ systems, first }: { systems: Record<string, SoilSystem>; first: string }) {
  const phone = usePhone();
  const [view, setView] = useState(first);
  const [quiz, setQuiz] = useState(false);
  const [soil, setSoil] = useState<string | null>(null);
  const [place, setPlace] = useState<string | null>(null);
  const [ask, setAsk] = useState(() => makeAsk(systems[first]!));
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const sys = systems[view]!;
  const { zones } = sys;
  const chosen = zones.find((z) => z.name === soil);
  const reset = (v: string, q: boolean) => {
    setView(v);
    setQuiz(q);
    setSoil(null);
    setPlace(null);
    setGot(null);
    setAsk(makeAsk(systems[v]!));
    setScore([0, 0]);
  };
  const fill = (d: string) => {
    if (quiz && !got) return d === ask.district ? "var(--accent)" : "var(--land)";
    if (chosen && has(chosen, d)) return chosen.color;
    return zones.find((z) => z.districts.includes(d))?.color ?? "var(--land)";
  };
  const lit = (d: string) => (quiz ? !got || d === ask.district : chosen ? has(chosen, d) : !place || place === d);
  const marked = quiz ? ask.district : place;
  const mark = RAJ_DISTRICTS.find((d) => d.name === marked);
  const size = phone ? 25 : 15;
  const half = mark ? nameOf(mark.name).length * size * 0.3 : 0;

  return (
    <DiagramFrame
      title={sys.title}
      controls={
        <button type="button" className="btn small" onClick={() => reset(view, !quiz)}>
          {quiz ? "Explore" : "Start quiz"}
        </button>
      }
      info={
        quiz ? (
          <div className="stack" style={{ gap: 8 }}>
            <div className="row">
              <strong>
                {sys.ask} {nameOf(ask.district)}?
              </strong>
              <span className="spacer" />
              <span className="chip">
                {score[0]}/{score[1]}
              </span>
            </div>
            <div className="grid grid-2" style={{ gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {ask.options.map((o) => (
                <button
                  key={o}
                  type="button"
                  className={`check-opt${got && o === ask.right ? " right" : got === o ? " wrong" : ""}`}
                  onClick={() => {
                    if (got) return;
                    setGot(o);
                    setScore(([r, t]) => [r + Number(o === ask.right), t + 1]);
                  }}
                >
                  {o}
                </button>
              ))}
            </div>
            {got && (
              <div className="row">
                <span className={`chip ${got === ask.right ? "good" : "bad"}`}>{got === ask.right ? "Right" : `No, ${ask.right}`}</span>
                <button
                  type="button"
                  className="btn small primary"
                  onClick={() => {
                    setAsk(makeAsk(sys, ask.district));
                    setGot(null);
                  }}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        ) : chosen ? (
          <span>
            <strong>{chosen.name}</strong> - {chosen.note}
          </span>
        ) : place ? (
          <span>
            <strong>{nameOf(place)}</strong> -{" "}
            {zonesOf(sys, place)
              .map((z) => z.name)
              .join(", ") ||
              (sys.none ?? "")}
            {sys.facts?.[place] && `. ${sys.facts[place]}`}
          </span>
        ) : (
          <span className="muted">Old district borders, so edges are approximate. Tap a name or a district.</span>
        )
      }
    >
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg label="Map" value={view} onChange={(v) => reset(v, quiz)} options={Object.entries(systems).map(([v, s]) => [v, phone ? s.short : s.label])} />
      </div>
      <svg viewBox={`0 0 ${RAJ_FRAME.width} ${RAJ_FRAME.height}`} role="img" aria-label={`${sys.title}: ${sys.label}`} style={{ maxHeight: 540 }}>
        {RAJ_DISTRICTS.map((d) => (
          <path
            key={d.name}
            d={d.d}
            className={quiz ? undefined : "hot"}
            fill={fill(d.name)}
            fillOpacity={lit(d.name) ? 0.95 : 0.25}
            stroke={marked === d.name ? "var(--ink)" : "var(--surface)"}
            strokeWidth={marked === d.name ? 2.5 : 1}
            onClick={() => {
              if (quiz) return;
              setSoil(null);
              setPlace(place === d.name ? null : d.name);
            }}
          >
            <title>{nameOf(d.name)}</title>
          </path>
        ))}
        {!phone &&
          !quiz &&
          RAJ_DISTRICTS.filter((d) => d.name !== marked).map((d) => (
            <text key={d.name} x={d.cx} y={d.cy + 3} textAnchor="middle" className="svg-label" pointerEvents="none" style={{ fontSize: 9.5, strokeWidth: 2.5 }}>
              {nameOf(d.name)}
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
            {nameOf(mark.name)}
          </text>
        )}
      </svg>
      {!quiz && (
        <PickChips
          items={zones.map((z) => [z.name, z.name])}
          colors={zones.map((z) => z.color)}
          value={soil}
          onPick={(v) => {
            setPlace(null);
            setSoil(v);
          }}
        />
      )}
    </DiagramFrame>
  );
}

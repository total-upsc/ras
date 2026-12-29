import { useMemo, useState } from "react";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { project } from "@/content/geo/types";
import { ARAVALLI_LINE, DISTRICT_REGION, PROOF_SITES, REGIONS, type RegionId, type Site } from "@/content/geo/rajasthan";
import { Compass, DiagramFrame, Seg, type DiagramProps, usePhone, PhoneLabel, PickChips } from "./Frame";

type Mode = "explore" | "quiz" | "proofs";
type ColourBy = "region" | "origin";

const ORIGIN_COLOR = { G: "var(--gondwana)", T: "var(--tethys)" } as const;
const SITE_ICON: Record<Site["kind"], string> = { salt: "◆", fossil: "▲", harappan: "■", peak: "⛰" };
const ORDER: RegionId[] = ["thar", "aravalli", "plain", "hadoti"];

/** Short region names for the phone map: lon, lat, name. */
const REGION_LABELS: [number, number, string][] = [
  [71.9, 27.4, "Thar"],
  [73.75, 25.0, "Aravalli"],
  [76.3, 26.7, "East plain"],
  [76.0, 24.8, "Hadoti"],
];

const aravalliPath = ARAVALLI_LINE.map(([lon, lat], i) => {
  const [x, y] = project(RAJ_FRAME, lon, lat);
  return `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
}).join("");

function pick<T>(list: T[], not?: T): T {
  const pool = list.filter((x) => x !== not);
  return pool[Math.floor(Math.random() * pool.length)]!;
}

/** Rajasthan's 4 physical regions on the real district map: explore, quiz, proof sites. */
export default function GtMap({ props }: DiagramProps) {
  const highlight = props?.highlight as string | undefined;
  const [mode, setMode] = useState<Mode>(props?.layer === "proofs" ? "proofs" : "explore");
  const [colourBy, setColourBy] = useState<ColourBy>(highlight === "G" || highlight === "T" ? "origin" : "region");
  const [selected, setSelected] = useState<string | null>(null);
  const [site, setSite] = useState<Site | null>(null);
  const phone = usePhone();
  const [quiz, setQuiz] = useState(() => ({ district: pick(RAJ_DISTRICTS.map((d) => d.name)), result: null as null | boolean, right: 0, total: 0 }));

  const fillOf = (name: string) => {
    const r = REGIONS[DISTRICT_REGION[name] ?? "thar"];
    if (mode === "quiz" && quiz.result === null) return "var(--surface-2)";
    return colourBy === "origin" ? ORIGIN_COLOR[r.origin] : r.color;
  };

  const isDim = (name: string) => {
    const r = REGIONS[DISTRICT_REGION[name] ?? "thar"];
    if (mode === "quiz") return false;
    if (highlight === "G" || highlight === "T") return r.origin !== highlight;
    if (highlight === "hadoti") return r.id !== "hadoti";
    if (selected) return DISTRICT_REGION[selected] !== r.id;
    return false;
  };

  const answer = (region: RegionId) => {
    if (quiz.result !== null) return;
    const ok = DISTRICT_REGION[quiz.district] === region;
    setQuiz((q) => ({ ...q, result: ok, right: q.right + (ok ? 1 : 0), total: q.total + 1 }));
  };
  const nextQuiz = () =>
    setQuiz((q) => ({
      ...q,
      district: pick(
        RAJ_DISTRICTS.map((d) => d.name),
        q.district,
      ),
      result: null,
    }));

  const selRegion = selected ? REGIONS[DISTRICT_REGION[selected] ?? "thar"] : null;

  const info = useMemo(() => {
    if (mode === "quiz") {
      const r = REGIONS[DISTRICT_REGION[quiz.district] ?? "thar"];
      return (
        <div>
          <div className="row">
            <strong>Which region is {quiz.district} mainly in?</strong>
            <span className="spacer" />
            <span className="chip">
              {quiz.right}/{quiz.total}
            </span>
          </div>
          <div className="row" style={{ marginTop: 8 }}>
            {ORDER.map((id) => (
              <button key={id} type="button" className="btn small" onClick={() => answer(id)} disabled={quiz.result !== null}>
                {REGIONS[id].name.replace(/ \(.*\)/, "")}
              </button>
            ))}
          </div>
          {quiz.result !== null && (
            <div className="row" style={{ marginTop: 8 }}>
              <span className={`chip ${quiz.result ? "good" : "bad"}`}>{quiz.result ? "Right" : "Not quite"}</span>
              <span>
                {quiz.district} → <strong>{r.name}</strong> = {r.origin === "G" ? "Gondwana" : "Tethys"} ({r.era})
              </span>
              <span className="spacer" />
              <button type="button" className="btn small primary" onClick={nextQuiz}>
                Next district
              </button>
            </div>
          )}
        </div>
      );
    }
    if (mode === "proofs") {
      return site ? (
        <span>
          <strong>{site.name}</strong> - {site.note}
        </span>
      ) : (
        <span className="muted">Tap a marker. ◆ salt lake · ▲ fossil park · ■ Harappan site · ⛰ peak</span>
      );
    }
    if (selected && selRegion)
      return (
        <span>
          <strong>{selected}</strong> → {selRegion.name} ·{" "}
          <span className={`chip ${selRegion.origin === "G" ? "warn" : "info"}`}>{selRegion.origin === "G" ? "G - Gondwana" : "T - Tethys"}</span> ·{" "}
          {selRegion.era} · part of the {selRegion.partOf}. <span className="muted">{selRegion.note}</span>
        </span>
      );
    return <span className="muted">Tap a district. The dashed line is the Aravalli crest (SW → NE).</span>;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, quiz, site, selected, selRegion]);

  const selShape = RAJ_DISTRICTS.find((d) => d.name === selected);
  const quizShape = RAJ_DISTRICTS.find((d) => d.name === quiz.district);

  return (
    <DiagramFrame
      title="Rajasthan: G and T regions"
      controls={
        <>
          {mode !== "quiz" && (
            <Seg<ColourBy>
              label="Colour by"
              value={colourBy}
              onChange={setColourBy}
              options={[
                ["region", "4 regions"],
                ["origin", "G / T"],
              ]}
            />
          )}
          <Seg<Mode>
            label="Mode"
            value={mode}
            onChange={(m) => {
              setMode(m);
              setSelected(null);
              setSite(null);
            }}
            options={[
              ["explore", "Explore"],
              ["quiz", "Quiz"],
              ["proofs", "Proofs"],
            ]}
          />
        </>
      }
      info={info}
    >
      <svg viewBox={`-10 -10 ${RAJ_FRAME.width + 20} ${RAJ_FRAME.height + 20}`} role="img" aria-label="Map of Rajasthan districts coloured by physical region">
        {RAJ_DISTRICTS.map((d) => (
          <path
            key={d.name}
            d={d.d}
            className="hot"
            fill={fillOf(d.name)}
            fillOpacity={isDim(d.name) ? 0.18 : mode === "proofs" ? 0.45 : 0.85}
            stroke="var(--surface)"
            strokeWidth={selected === d.name ? 2.5 : 1}
            onClick={() => mode === "explore" && setSelected((s) => (s === d.name ? null : d.name))}
          >
            <title>{d.name}</title>
          </path>
        ))}
        {mode === "quiz" && quizShape && (
          <path d={quizShape.d} fill="var(--accent)" fillOpacity={0.9} stroke="var(--ink)" strokeWidth={2} pointerEvents="none">
            <animate attributeName="fill-opacity" values="0.9;0.5;0.9" dur="1.6s" repeatCount="indefinite" />
          </path>
        )}
        <path
          d={aravalliPath}
          fill="none"
          stroke={highlight === "aravalli" ? "var(--accent)" : "var(--ink)"}
          strokeWidth={highlight === "aravalli" ? 5 : 2.5}
          strokeDasharray="7 5"
          strokeLinecap="round"
          pointerEvents="none"
        />
        {mode === "explore" &&
          !phone &&
          RAJ_DISTRICTS.map((d) => (
            <text key={d.name} x={d.cx} y={d.cy} textAnchor="middle" className="svg-small" pointerEvents="none" style={{ fontSize: 9.5 }}>
              {d.name}
            </text>
          ))}
        {mode === "proofs" &&
          PROOF_SITES.map((s) => {
            const [x, y] = project(RAJ_FRAME, s.lon, s.lat);
            const on = site?.id === s.id;
            return (
              <g key={s.id} className="hot" transform={`translate(${x},${y})`} onClick={() => setSite(s)}>
                <circle r={(on ? 15 : 12) * (phone ? 1.5 : 1)} fill={on ? "var(--accent)" : "var(--surface)"} stroke="var(--ink)" strokeWidth={1.5} />
                <text textAnchor="middle" dy={phone ? 8 : 4.5} style={{ fontSize: phone ? 21 : 12, fill: on ? "var(--accent-ink)" : "var(--ink)" }}>
                  {SITE_ICON[s.kind]}
                </text>
                {!phone && (
                  <text x={16} dy={4} className="svg-label">
                    {s.name}
                  </text>
                )}
              </g>
            );
          })}
        {phone &&
          mode === "explore" &&
          !selected &&
          REGION_LABELS.map(([lon, lat, text]) => {
            const [x, y] = project(RAJ_FRAME, lon, lat);
            return (
              <text key={text} x={x} y={y} textAnchor="middle" className="svg-label" pointerEvents="none" style={{ fontSize: 25, strokeWidth: 6 }}>
                {text}
              </text>
            );
          })}
        {phone && mode === "explore" && selShape && (
          <PhoneLabel x={selShape.cx} y={selShape.cy + 26} text={selShape.name} left={-6} right={RAJ_FRAME.width + 6} />
        )}
        {phone && mode === "proofs" && site && (
          <PhoneLabel
            x={project(RAJ_FRAME, site.lon, site.lat)[0]}
            y={project(RAJ_FRAME, site.lon, site.lat)[1] - 14}
            text={site.name}
            left={-6}
            right={RAJ_FRAME.width + 6}
          />
        )}
        <Compass x={RAJ_FRAME.width - 30} y={40} />
      </svg>
      {phone && mode === "proofs" && (
        <PickChips
          items={PROOF_SITES.map((s) => [s.id, `${SITE_ICON[s.kind]} ${s.name}`] as [string, string])}
          value={site?.id ?? null}
          onPick={(id) => setSite(PROOF_SITES.find((s) => s.id === id) ?? null)}
        />
      )}
      {mode !== "quiz" && (
        <div className="row" style={{ marginTop: 8, gap: 14 }}>
          {colourBy === "region"
            ? ORDER.map((id) => (
                <span key={id} className="row" style={{ gap: 6, fontSize: "0.86rem" }}>
                  <span style={{ width: 14, height: 14, borderRadius: 4, background: REGIONS[id].color }} />
                  {REGIONS[id].name.replace(/ \(.*\)/, "")} <strong>{REGIONS[id].origin}</strong>
                </span>
              ))
            : (["G", "T"] as const).map((g) => (
                <span key={g} className="row" style={{ gap: 6, fontSize: "0.86rem" }}>
                  <span style={{ width: 14, height: 14, borderRadius: 4, background: ORIGIN_COLOR[g] }} />
                  {g === "G" ? "G - Gondwana: Aravalli + Hadoti" : "T - Tethys: Thar + Eastern plain"}
                </span>
              ))}
        </div>
      )}
    </DiagramFrame>
  );
}

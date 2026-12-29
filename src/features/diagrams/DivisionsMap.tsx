import { useState } from "react";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { DISTRICT_REGION, type RegionId } from "@/content/geo/rajasthan";
import { project } from "@/content/geo/types";
import { Compass, DiagramFrame, Seg, type DiagramProps, usePhone, PickChips } from "./Frame";

type Mode = "four" | "mishra" | "desert";
type Measure = "area" | "people";

const FOUR: Record<RegionId, { name: string; area: number; people: number; rain: string; soil: string; climate: string; color: string }> = {
  thar: { name: "North-west desert", area: 61.11, people: 40, rain: "under 25-50 cm", soil: "Sandy", climate: "Arid + semi-arid", color: "var(--thar)" },
  aravalli: {
    name: "Aravalli hills",
    area: 9,
    people: 10,
    rain: "50-90 cm (Abu ~150)",
    soil: "Mountain / forest",
    climate: "Sub-humid",
    color: "var(--aravalli)",
  },
  plain: { name: "Eastern plain", area: 23, people: 39, rain: "60-80 cm", soil: "Alluvial", climate: "Humid", color: "var(--plain)" },
  hadoti: {
    name: "Hadoti plateau",
    area: 6.89,
    people: 11,
    rain: "80-100 cm +",
    soil: "Black (cotton)",
    climate: "Very humid (wettest)",
    color: "var(--hadoti)",
  },
};
const ORDER: RegionId[] = ["thar", "plain", "aravalli", "hadoti"];

const MISHRA: [number, number, string][] = [
  [73.9, 29.45, "1 Canal (Nahri)"],
  [71.0, 27.1, "2 Arid desert"],
  [73.7, 27.25, "3 Semi-arid desert"],
  [73.9, 25.55, "4 Aravalli"],
  [76.4, 27.5, "5 Eastern agri-industrial"],
  [75.9, 24.75, "6 South-eastern (Hadoti)"],
  [77.3, 26.2, "7 Chambal ravines"],
];

type Part = "arid" | "luni" | "nagaur" | "shekhawati" | "ghaggar";
const PARTS: Record<Part, { name: string; color: string; note: string; districts: string[] }> = {
  arid: {
    name: "Arid (Marusthali)",
    color: "#e8b45a",
    note: "0-25 cm rain, ~1 lakh km²; 58.5% dunes, rocky hamada in Jaisalmer.",
    districts: ["Jaisalmer", "Barmer", "Bikaner", "Jodhpur"],
  },
  luni: {
    name: "1 Luni basin (Godwar)",
    color: "#5aa36a",
    note: "Jodhpur, Balotra, Pali, Barmer, Jalore. Salty after Balotra → halophytes; Nehad marsh in Jalore.",
    districts: ["Pali", "Jalor"],
  },
  nagaur: {
    name: "2 Nagauri upland",
    color: "#d9822b",
    note: "Salt lakes (Didwana, Kuchaman, Sambhar edge). Hump belt: fluoride → fluorosis.",
    districts: ["Nagaur"],
  },
  shekhawati: {
    name: "3 Shekhawati inland drainage",
    color: "#8b5cf6",
    note: "Sikar, Churu, Jhunjhunu. Kantli dies in the sand; Torawati, Beed, Johad, Sar.",
    districts: ["Sikar", "Churu", "Jhunjhunun"],
  },
  ghaggar: {
    name: "4 Ghaggar plain",
    color: "#3b82c4",
    note: "Ganganagar, Hanumangarh. Nali / Paat basin; Kathi-Baggi loamy soil → canal food bowl.",
    districts: ["Ganganagar", "Hanumangarh"],
  },
};
const partOf = (d: string) => (Object.keys(PARTS) as Part[]).find((p) => PARTS[p].districts.includes(d));

/** Rajasthan's physical divisions: the 4 by relief + climate, Mishra's 7, and the desert's own split. */
export default function DivisionsMap({ props }: DiagramProps) {
  const [mode, setMode] = useState<Mode>((props?.mode as Mode) ?? "four");
  const [measure, setMeasure] = useState<Measure>((props?.measure as Measure) ?? "area");
  const [sel, setSel] = useState<RegionId | null>(null);
  const [part, setPart] = useState<Part | null>(null);
  const phone = usePhone();

  const fill = (d: string) => {
    const r = DISTRICT_REGION[d];
    if (mode === "desert") {
      const p = partOf(d);
      return p ? PARTS[p].color : "var(--surface-2)";
    }
    if (!r) return "var(--surface-2)";
    return FOUR[r].color;
  };
  const dim = (d: string) => {
    if (mode === "desert") return part && partOf(d) !== part ? 0.3 : 0.9;
    if (mode === "mishra") return 0.45;
    return sel && DISTRICT_REGION[d] !== sel ? 0.3 : 0.9;
  };
  const tap = (d: string) => {
    if (mode === "desert") {
      const p = partOf(d) ?? null;
      setPart((x) => (x === p ? null : p));
    } else if (mode === "four") {
      const r = DISTRICT_REGION[d] ?? null;
      setSel((x) => (x === r ? null : r));
    }
  };

  const info =
    mode === "mishra" ? (
      <span>
        <strong>V.C. Mishra, 'Geography of Rajasthan' (1967): 7 regions = 3 + 1 + 3.</strong> Three west of the Aravalli (canal, arid, semi-arid), the Aravalli,
        three east (agri-industrial, Hadoti, Chambal ravines). Labels are placed roughly.
      </span>
    ) : mode === "desert" ? (
      part ? (
        <span>
          <strong>{PARTS[part].name}</strong> - {PARTS[part].note}
        </span>
      ) : (
        <span className="muted">Semi-arid belt south → north: L-N-S-G. Shading is by old district, so the real belt edges are rougher. Tap a colour.</span>
      )
    ) : sel ? (
      <span>
        <strong>{FOUR[sel].name}</strong> - area {FOUR[sel].area}%, people ~{FOUR[sel].people}% · {FOUR[sel].climate}, rain {FOUR[sel].rain} · soil:{" "}
        {FOUR[sel].soil}
      </span>
    ) : (
      <span className="muted">District colours show the division that covers most of it. Tap one.</span>
    );

  return (
    <DiagramFrame
      title="Physical divisions of Rajasthan"
      controls={
        <Seg<Mode>
          label="View"
          value={mode}
          onChange={(m) => {
            setMode(m);
            setSel(null);
            setPart(null);
          }}
          options={[
            ["four", "4 divisions"],
            ["mishra", "Mishra 7"],
            ["desert", "Desert split"],
          ]}
        />
      }
      info={info}
    >
      <svg viewBox={`-10 -10 ${RAJ_FRAME.width + 20} ${RAJ_FRAME.height + 20}`} role="img" aria-label="Map of Rajasthan's physical divisions">
        {RAJ_DISTRICTS.map((d) => (
          <path
            key={d.name}
            d={d.d}
            className="hot"
            fill={fill(d.name)}
            fillOpacity={dim(d.name)}
            stroke="var(--surface)"
            strokeWidth={1}
            onClick={() => tap(d.name)}
          >
            <title>{d.name}</title>
          </path>
        ))}
        {mode === "mishra" &&
          MISHRA.map(([lon, lat, t]) => {
            const [x, y] = project(RAJ_FRAME, lon, lat);
            return (
              <text key={t} x={x} y={y} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 30 : 12, strokeWidth: phone ? 7 : undefined }}>
                {phone ? t.split(" ")[0] : t}
              </text>
            );
          })}
        {mode === "four" &&
          ORDER.map((r) => {
            const pos: Record<RegionId, [number, number]> = { thar: [71.6, 27.6], aravalli: [73.75, 25.2], plain: [76.4, 26.9], hadoti: [76.0, 24.8] };
            const [x, y] = project(RAJ_FRAME, pos[r][0], pos[r][1]);
            return (
              <text
                key={r}
                x={x}
                y={y}
                textAnchor="middle"
                className="svg-label"
                pointerEvents="none"
                style={{ fontSize: phone ? 24 : undefined, strokeWidth: phone ? 6 : undefined }}
              >
                {FOUR[r][measure]}%
              </text>
            );
          })}
        <Compass x={RAJ_FRAME.width - 20} y={30} />
      </svg>
      {phone && mode === "mishra" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 4, marginTop: 8, fontSize: "0.9rem" }}>
          {MISHRA.map(([, , t]) => (
            <span key={t}>
              <strong>{t.split(" ")[0]}</strong> {t.split(" ").slice(1).join(" ")}
            </span>
          ))}
        </div>
      )}
      {phone && mode === "desert" && (
        <PickChips
          items={(Object.keys(PARTS) as Part[]).map((k) => [k, PARTS[k].name] as [Part, string])}
          value={part}
          onPick={setPart}
          colors={(Object.keys(PARTS) as Part[]).map((k) => PARTS[k].color)}
        />
      )}
      {mode === "four" && (
        <>
          <div className="row" style={{ marginTop: 8 }}>
            <Seg<Measure>
              label="Bar shows"
              value={measure}
              onChange={setMeasure}
              options={[
                ["area", "Area"],
                ["people", "Population"],
              ]}
            />
          </div>
          <div style={{ display: "flex", height: 28, borderRadius: 8, overflow: "hidden", marginTop: 8 }} role="group" aria-label={`Share of ${measure}`}>
            {ORDER.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setSel((x) => (x === r ? null : r))}
                title={FOUR[r].name}
                style={{
                  flex: FOUR[r][measure],
                  background: FOUR[r].color,
                  border: 0,
                  cursor: "pointer",
                  font: "700 11px var(--font)",
                  color: "var(--ink)",
                  opacity: sel && sel !== r ? 0.45 : 1,
                }}
              >
                {FOUR[r][measure] > 8 ? `${FOUR[r].name.split(" ").slice(-1)[0]} ${FOUR[r][measure]}%` : `${FOUR[r][measure]}`}
              </button>
            ))}
          </div>
        </>
      )}
    </DiagramFrame>
  );
}

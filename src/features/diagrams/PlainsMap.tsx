import { useState } from "react";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { project } from "@/content/geo/types";
import { DiagramFrame, PickChips, Seg, usePhone, type DiagramProps } from "./Frame";

type Part = "mahi" | "mewar" | "malpura" | "banganga" | "chambal";
const PARTS: Record<Part, { name: string; color: string; at: [number, number]; map: string[]; note: string }> = {
  mahi: {
    name: "Mahi",
    color: "#c2553d",
    at: [74.1, 23.62],
    map: ["Dungarpur", "Banswara"],
    note: "CHHAPPAN plain (56 villages), Vagad. Dungarpur, Banswara, Pratapgarh. Red loamy soil: maize, rice, sugarcane.",
  },
  mewar: {
    name: "Banas: Mewar",
    color: "#9a7b3f",
    at: [74.55, 25.15],
    map: ["Rajsamand", "Bhilwara", "Chittaurgarh"],
    note: "Southern Banas plain. Rajsamand, Bhilwara, Chittorgarh, Udaipur. Brown soil: maize, jowar, mustard.",
  },
  malpura: {
    name: "Banas: Malpura-Karauli",
    color: "#c9a13b",
    at: [75.5, 26.1],
    map: ["Ajmer", "Tonk", "Sawai Madhopur"],
    note: "Northern Banas plain. Ajmer, Tonk, Sawai Madhopur. Brown soil: maize, jowar, mustard.",
  },
  banganga: {
    name: "Banganga (Rohi)",
    color: "#5a9a52",
    at: [76.2, 27.15],
    map: ["Jaipur", "Dausa", "Alwar", "Bharatpur"],
    note: "Jaipur, Kotputli-Behror, Dausa (+ Alwar-Bharatpur side). Most fertile ALLUVIAL soil: wheat, barley, mustard. Densest part of the state.",
  },
  chambal: {
    name: "Chambal (beehad)",
    color: "#4f7fb8",
    at: [77.1, 26.5],
    map: ["Dhaulpur", "Karauli"],
    note: "Ravine plain: Dholpur, Karauli, Sawai Madhopur, Kota, Bundi, Chittorgarh. Black + alluvial soil: mustard, wheat, rice.",
  },
};
const DENSITY: Record<string, number> = { Jaipur: 595, Bharatpur: 503, Dausa: 476, Alwar: 438 };
const P = (lon: number, lat: number) => project(RAJ_FRAME, lon, lat);
const [X0, Y0] = P(72.6, 28.4);
const [X1, Y1] = P(78.4, 23.0);

/** The parts of the eastern plain by district, and the four densest districts. */
export default function PlainsMap({ props }: DiagramProps) {
  const [view, setView] = useState<"plains" | "density">(props?.view === "density" ? "density" : "plains");
  const [sel, setSel] = useState<Part | null>((props?.show as Part) ?? null);
  const phone = usePhone();
  const partOf = (d: string) => (Object.keys(PARTS) as Part[]).find((p) => PARTS[p].map.includes(d));

  return (
    <DiagramFrame
      title="Eastern plain"
      controls={
        <Seg<"plains" | "density">
          label="View"
          value={view}
          onChange={setView}
          options={[
            ["plains", "The plains"],
            ["density", "Population density"],
          ]}
        />
      }
      info={
        view === "density" ? (
          <span>
            <strong>J-B-D-A</strong> - Jaipur 595, Bharatpur 503, Dausa 476, Alwar 438 people per km² (Census 2011). Rajasthan average 200.
          </span>
        ) : sel ? (
          <span>
            <strong>{PARTS[sel].name} plain</strong> - {PARTS[sel].note}
          </span>
        ) : (
          <span className="muted">Shaded by whole old districts, so edges are approximate. Tap a plain.</span>
        )
      }
    >
      <svg viewBox={`${X0} ${Y0} ${X1 - X0} ${Y1 - Y0}`} role="img" aria-label="Map of the eastern plain of Rajasthan">
        {RAJ_DISTRICTS.map((d) => {
          const p = partOf(d.name);
          const n = DENSITY[d.name];
          const fill = view === "density" ? (n ? "var(--accent)" : "var(--surface-2)") : p ? PARTS[p].color : "var(--surface-2)";
          const opacity = view === "density" ? (n ? n / 620 : 1) : p && sel && p !== sel ? 0.3 : 0.9;
          return (
            <path
              key={d.name}
              d={d.d}
              className={p && view === "plains" ? "hot" : undefined}
              fill={fill}
              fillOpacity={opacity}
              stroke="var(--surface)"
              strokeWidth={0.8}
              onClick={() => view === "plains" && setSel((s) => (p && s !== p ? p : null))}
            >
              <title>{d.name}</title>
            </path>
          );
        })}
        {view === "plains"
          ? (Object.keys(PARTS) as Part[]).map((k) => {
              const [x, y] = P(...PARTS[k].at);
              return (
                <text
                  key={k}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  className="svg-label"
                  pointerEvents="none"
                  style={{ fontSize: phone ? 13 : 8, strokeWidth: phone ? 3 : 2 }}
                >
                  {phone ? PARTS[k].name.replace(/^Banas: | \(.*$/g, "") : PARTS[k].name}
                </text>
              );
            })
          : RAJ_DISTRICTS.filter((d) => DENSITY[d.name]).map((d) => (
              <text key={d.name} x={d.cx} y={d.cy} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 12 : 8, strokeWidth: phone ? 3 : 2 }}>
                {phone ? "" : `${d.name} `}
                {DENSITY[d.name]}
              </text>
            ))}
      </svg>
      {phone && view === "plains" && <PickChips items={(Object.keys(PARTS) as Part[]).map((k) => [k, PARTS[k].name])} value={sel} onPick={setSel} />}
    </DiagramFrame>
  );
}

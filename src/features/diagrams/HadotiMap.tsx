import { useState } from "react";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { project } from "@/content/geo/types";
import { DiagramFrame, PhoneLabel, PickChips, Seg, usePhone, type DiagramProps } from "./Frame";

type Item = "gbf" | "bundi" | "mukundra" | "shahabad" | "ramgarh" | "dag" | "uparmal";
const ITEMS: Record<Item, { name: string; note: string }> = {
  gbf: { name: "Great Boundary Fault", note: "Between the Aravalli and the Vindhyan rocks; north + west edge of Hadoti." },
  bundi: { name: "Bundi hills, 96 km", note: "Crescent hills." },
  mukundra: { name: "Mukundra hills, 120 km", note: "Crescent hills, Kota-Jhalawar." },
  shahabad: { name: "Shahabad upland", note: "East Baran; horse-shoe shaped hills." },
  ramgarh: { name: "Ramgarh crater", note: "Baran. METEOR impact, a lake in the bowl; India's 3rd confirmed crater after Lonar and Dhala." },
  dag: { name: "Dag-Gangdhar upland", note: "South-west Jhalawar; part of the Malwa lava upland." },
  uparmal: { name: "Uparmal", note: "Lava upland: Bijolia (Bhilwara) to Bhainsrorgarh (Chittorgarh)." },
};
const CORE = ["Kota", "Bundi", "Baran", "Jhalawar"];
const P = (lon: number, lat: number) => project(RAJ_FRAME, lon, lat);
const line = (pts: [number, number][]) => pts.map((p) => P(...p).join(",")).join(" ");
const GBF: [number, number][] = [
  [77.9, 26.85],
  [77.1, 26.35],
  [76.4, 25.95],
  [75.7, 25.55],
  [75.15, 25.15],
  [74.75, 24.6],
  [74.55, 24.0],
];
const BUNDI: [number, number][] = [
  [75.35, 25.15],
  [75.65, 25.4],
  [75.95, 25.6],
  [76.3, 25.7],
];
const MUKUNDRA: [number, number][] = [
  [75.6, 24.85],
  [75.85, 24.78],
  [76.15, 24.65],
  [76.4, 24.45],
];
const [X0, Y0] = P(74.0, 27.0);
const [X1, Y1] = P(78.3, 23.5);

/** Hadoti: the fault, crescent hills, uplands and crater; plus a side view of the fault. */
export default function HadotiMap({ props }: DiagramProps) {
  const [view, setView] = useState<"map" | "side">(props?.view === "side" ? "side" : "map");
  const [sel, setSel] = useState<Item | null>((props?.show as Item) ?? null);
  const phone = usePhone();
  const hit = (i: Item) => ({ className: "hot", onClick: () => setSel((s) => (s === i ? null : i)), opacity: sel && sel !== i ? 0.4 : 1 });
  const label = (i: Item, lon: number, lat: number, anchor: "start" | "middle" | "end" = "middle") => {
    const [x, y] = P(lon, lat);
    if (phone) return sel === i ? <PhoneLabel x={x} y={y} text={ITEMS[i].name} left={X0} right={X1} /> : null;
    return (
      <text x={x} y={y} textAnchor={anchor} className="svg-label" style={{ fontSize: 6.4, strokeWidth: 1.6 }}>
        {ITEMS[i].name}
      </text>
    );
  };
  const dot = (lon: number, lat: number, fill: string, r = 4) => {
    const [x, y] = P(lon, lat);
    return <circle cx={x} cy={y} r={r} fill={fill} stroke="var(--surface)" strokeWidth={1} />;
  };

  return (
    <DiagramFrame
      title="Hadoti plateau"
      controls={
        <Seg<"map" | "side">
          label="View"
          value={view}
          onChange={setView}
          options={[
            ["map", "Map"],
            ["side", "Fault, side view"],
          ]}
        />
      }
      info={
        view === "side" ? (
          <span>
            <strong>Great Boundary Fault</strong> - a deep crack. West of it: old, folded ARAVALLI rocks. East of it: flat, layered VINDHYAN sandstone of
            Hadoti.
          </span>
        ) : sel ? (
          <span>
            <strong>{ITEMS[sel].name}</strong> - {ITEMS[sel].note}
          </span>
        ) : (
          <span className="muted">Green = the four Kota-division districts. Lines and spots are approximate. Tap a feature.</span>
        )
      }
    >
      {view === "map" ? (
        <svg viewBox={`${X0} ${Y0} ${X1 - X0} ${Y1 - Y0}`} role="img" aria-label="Map of the Hadoti plateau">
          {RAJ_DISTRICTS.map((d) => (
            <path key={d.name} d={d.d} fill={CORE.includes(d.name) ? "var(--hadoti)" : "var(--surface-2)"} stroke="var(--surface)" strokeWidth={0.8}>
              <title>{d.name}</title>
            </path>
          ))}
          <g {...hit("gbf")}>
            <polyline points={line(GBF)} fill="none" stroke="transparent" strokeWidth={12} />
            <polyline points={line(GBF)} fill="none" stroke="var(--bad)" strokeWidth={2.4} strokeDasharray="6 3" />
            {label("gbf", 76.25, 26.15, "end")}
          </g>
          <g {...hit("bundi")}>
            <polyline points={line(BUNDI)} fill="none" stroke="var(--aravalli)" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
            {label("bundi", 75.95, 25.4, "start")}
          </g>
          <g {...hit("mukundra")}>
            <polyline points={line(MUKUNDRA)} fill="none" stroke="var(--aravalli)" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
            {label("mukundra", 76.1, 24.84, "start")}
          </g>
          <g {...hit("uparmal")}>
            {dot(75.3, 24.98, "#7c5cc4")}
            {label("uparmal", 75.2, 24.95, "end")}
          </g>
          <g {...hit("ramgarh")}>
            {dot(76.62, 25.33, "var(--info)")}
            {label("ramgarh", 76.72, 25.3, "start")}
          </g>
          <g {...hit("shahabad")}>
            {dot(77.1, 25.13, "var(--good)")}
            {label("shahabad", 77.1, 25.0)}
          </g>
          <g {...hit("dag")}>
            {dot(75.75, 23.95, "var(--good)")}
            {label("dag", 75.85, 23.8)}
          </g>
        </svg>
      ) : (
        <svg viewBox="0 0 600 250" role="img" aria-label="Side view of the Great Boundary Fault">
          <path d="M0,250 V110 L50,70 L90,96 L140,46 L190,86 L240,60 L292,108 L262,250Z" fill="var(--aravalli)" />
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M0,${140 + k * 30} q45,-34 90,0 t90,0 t${92 - k * 7},-6`} fill="none" stroke="var(--surface)" strokeWidth={1.6} opacity={0.6} />
          ))}
          {["#cfa36a", "#b98a55", "#d8b27c", "#a57748", "#c4965f"].map((c, k) => (
            <path key={c} d={`M${300 - k * 6},${136 + k * 23} H600 V${159 + k * 23} H${294 - k * 6}Z`} fill={c} />
          ))}
          <line x1={302} y1={88} x2={264} y2={250} stroke="var(--bad)" strokeWidth={4} strokeDasharray="9 5" />
          <text x={130} y={32} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 22 : undefined }}>
            {phone ? "ARAVALLI (old)" : "ARAVALLI (older, folded)"}
          </text>
          <text x={460} y={124} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 22 : undefined }}>
            {phone ? "HADOTI (flat layers)" : "VINDHYAN / HADOTI (flat layers)"}
          </text>
          <text x={312} y={82} className="svg-label" style={{ fill: "var(--bad)", fontSize: phone ? 22 : undefined }}>
            Great Boundary Fault
          </text>
        </svg>
      )}
      {phone && view === "map" && <PickChips items={(Object.keys(ITEMS) as Item[]).map((k) => [k, ITEMS[k].name])} value={sel} onPick={setSel} />}
    </DiagramFrame>
  );
}

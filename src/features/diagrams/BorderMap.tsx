import { useState } from "react";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { project } from "@/content/geo/types";
import { Compass, DiagramFrame, type DiagramProps, usePhone, PhoneLabel } from "./Frame";

type NId = "pak" | "punjab" | "haryana" | "up" | "mp" | "gujarat";

interface Neighbour {
  id: NId;
  name: string;
  km: number;
  color: string;
  /** label position (lon, lat), outside the state */
  at: [number, number];
  /** districts on the OLD 33-district map that the map can colour */
  mapDistricts: string[];
  /** today's districts (41), as the exam wants them */
  examDistricts: string;
}

const N: Neighbour[] = [
  {
    id: "pak",
    name: "Pakistan",
    km: 1070,
    color: "#dc2626",
    at: [69.9, 28.9],
    mapDistricts: ["Ganganagar", "Bikaner", "Jodhpur", "Jaisalmer", "Barmer"],
    examDistricts: "Ganganagar, Bikaner, Phalodi, Jaisalmer (464 km, longest), Barmer. Shortest: Phalodi. Radcliffe line: Hindumalkot → Bakhasar.",
  },
  {
    id: "punjab",
    name: "Punjab",
    km: 89,
    color: "#7c3aed",
    at: [74.6, 30.55],
    mapDistricts: ["Ganganagar", "Hanumangarh"],
    examDistricts: "Sri Ganganagar, Hanumangarh - the shortest state border.",
  },
  {
    id: "haryana",
    name: "Haryana",
    km: 1262,
    color: "#0e7490",
    at: [76.2, 29.4],
    mapDistricts: ["Hanumangarh", "Churu", "Jhunjhunun", "Sikar", "Jaipur", "Alwar", "Bharatpur"],
    examDistricts: "Hanumangarh, Churu, Jhunjhunu, Sikar, Kotputli-Behror, Khairthal-Tijara, Alwar, Deeg (8). Jaipur and Bharatpur lost their stretch in 2023.",
  },
  {
    id: "up",
    name: "Uttar Pradesh",
    km: 877,
    color: "#15803d",
    at: [77.95, 27.75],
    mapDistricts: ["Bharatpur", "Dhaulpur"],
    examDistricts: "Deeg, Bharatpur, Dholpur (3) - 'DBD'.",
  },
  {
    id: "mp",
    name: "Madhya Pradesh",
    km: 1600,
    color: "#ca8a04",
    at: [76.9, 23.6],
    mapDistricts: ["Dhaulpur", "Karauli", "Sawai Madhopur", "Kota", "Baran", "Jhalawar", "Chittaurgarh", "Bhilwara", "Banswara"],
    examDistricts:
      "Dholpur, Karauli, Sawai Madhopur, Kota, Baran, Jhalawar, Chittorgarh, Bhilwara, Pratapgarh, Banswara (10). Kota and Chittorgarh meet it twice.",
  },
  {
    id: "gujarat",
    name: "Gujarat",
    km: 1022,
    color: "#be185d",
    at: [72.3, 23.55],
    mapDistricts: ["Banswara", "Dungarpur", "Udaipur", "Sirohi", "Jalor", "Barmer"],
    examDistricts: "Banswara, Dungarpur, Udaipur, Sirohi, Jalore, Barmer (6). Barmer's stretch is only 14 km.",
  },
];

const SHORT: Partial<Record<NId, string>> = { up: "UP", mp: "MP" };

const NOTES: Record<string, string> = {
  Ganganagar: "Pakistan + Punjab. Konna (north end) and Hindumalkot (start of the Radcliffe line) are here.",
  Hanumangarh: "TWO states: Punjab + Haryana.",
  Bharatpur: "Today the Haryana stretch belongs to Deeg; Bharatpur touches UP. Deeg = Haryana + UP.",
  Dhaulpur: "TWO states: UP + MP. Silana (east end). District HQ farthest from Pakistan.",
  Banswara: "TWO states: MP + Gujarat. Borkunda (south end), Tropic of Cancer, Mangarh hill (Raj-Guj dispute, 1913 massacre).",
  Barmer: "Pakistan + Gujarat. Bakhasar (end of the Radcliffe line). Shortest inter-state border: 14 km with Gujarat.",
  Jhalawar: "LONGEST inter-state border: ~520 km, all with MP.",
  Jaisalmer: "LONGEST Pakistan border: 464 km. Katra (west end).",
  Kota: "Meets MP TWICE - its border bends in and out of MP.",
  Chittaurgarh: "Meets MP TWICE - the district is in two parts. (Pratapgarh, also on MP, was cut from here.)",
  Bhilwara: "Shortest border with MP: ~16 km.",
  Jodhpur: "On this old map Jodhpur still holds Phalodi - today PHALODI has this Pakistan stretch (the shortest one).",
  Jaipur: "On this old map; today the Haryana stretch belongs to Kotputli-Behror.",
  Alwar: "Haryana. (Khairthal-Tijara, cut from Alwar, also touches Haryana.)",
};

const P = (lon: number, lat: number) => project(RAJ_FRAME, lon, lat);

/** Who touches whom: pick a neighbour or tap a district. */
export default function BorderMap({ props }: DiagramProps) {
  const [nb, setNb] = useState<NId | null>((props?.neighbour as NId) ?? null);
  const [dist, setDist] = useState<string | null>((props?.district as string) ?? null);
  const phone = usePhone();
  const active = N.find((n) => n.id === nb) ?? null;
  const neighboursOf = (d: string) => N.filter((n) => n.mapDistricts.includes(d));
  const distShape = RAJ_DISTRICTS.find((d) => d.name === dist);
  const total = N.reduce((s, n) => s + n.km, 0);

  const fillOf = (d: string) => {
    if (active) return active.mapDistricts.includes(d) ? active.color : "var(--surface-2)";
    if (dist === d) return "var(--accent)";
    const ns = neighboursOf(d);
    if (ns.length === 0) return "var(--surface-2)";
    return ns.length > 1 ? "var(--ink-2)" : ns[0]!.color;
  };

  return (
    <DiagramFrame
      title="Boundaries: 5,920 km"
      hint="Tap a neighbour or a district"
      info={
        active ? (
          <span>
            <strong>
              {active.name} - {active.km.toLocaleString("en-IN")} km
            </strong>
            {active.id === "pak" ? " (18%)" : ""}: {active.examDistricts}
          </span>
        ) : dist ? (
          <span>
            <strong>{dist}</strong> →{" "}
            {neighboursOf(dist)
              .map((n) => n.name)
              .join(" + ") || "no outside border (interior district)"}
            . {NOTES[dist] ?? ""}
          </span>
        ) : (
          <span className="muted">
            Grey = touches TWO neighbours. MaHa GUPta: MP 1,600 › Haryana 1,262 › Gujarat 1,022 › UP 877 › Punjab 89 = 4,850 + Pakistan 1,070 = 5,920.
          </span>
        )
      }
    >
      <svg
        viewBox={phone ? `-38 -58 ${RAJ_FRAME.width + 82} ${RAJ_FRAME.height + 92}` : `-30 -40 ${RAJ_FRAME.width + 60} ${RAJ_FRAME.height + 70}`}
        role="img"
        aria-label="Rajasthan border districts by neighbour"
      >
        {RAJ_DISTRICTS.map((d) => (
          <path
            key={d.name}
            d={d.d}
            className="hot"
            fill={fillOf(d.name)}
            fillOpacity={0.85}
            stroke="var(--surface)"
            strokeWidth={dist === d.name ? 3 : 1}
            onClick={() => {
              setNb(null);
              setDist((x) => (x === d.name ? null : d.name));
            }}
          >
            <title>{d.name}</title>
          </path>
        ))}
        {(phone ? [] : RAJ_DISTRICTS.filter((d) => neighboursOf(d.name).length)).map((d) => (
          <text key={d.name} x={d.cx} y={d.cy} textAnchor="middle" className="svg-small" pointerEvents="none" style={{ fontSize: 9.5 }}>
            {d.name}
          </text>
        ))}
        {N.map((n) => {
          const [x, y] = P(n.at[0], n.at[1]);
          const on = nb === n.id;
          return (
            <g
              key={n.id}
              className="hot"
              transform={`translate(${x},${y})`}
              onClick={() => {
                setDist(null);
                setNb(on ? null : n.id);
              }}
            >
              <rect
                x={phone ? -62 : -58}
                y={phone ? -29 : -15}
                width={phone ? 124 : 116}
                height={phone ? 58 : 30}
                rx={8}
                fill={on ? n.color : "var(--surface)"}
                stroke={n.color}
                strokeWidth={2}
              />
              <text textAnchor="middle" y={phone ? -4 : -1} style={{ font: `700 ${phone ? 23 : 11}px var(--font)`, fill: on ? "#fff" : "var(--ink)" }}>
                {phone ? (SHORT[n.id] ?? n.name) : n.name}
              </text>
              <text textAnchor="middle" y={phone ? 21 : 11} style={{ font: `600 ${phone ? 22 : 10}px var(--font)`, fill: on ? "#fff" : "var(--ink-2)" }}>
                {n.km.toLocaleString("en-IN")} km
              </text>
            </g>
          );
        })}
        {phone && distShape && <PhoneLabel x={distShape.cx} y={distShape.cy + 26} text={distShape.name} left={-34} right={RAJ_FRAME.width + 40} />}
        <Compass x={RAJ_FRAME.width - 10} y={RAJ_FRAME.height - 40} />
      </svg>
      <div style={{ display: "flex", height: 26, borderRadius: 8, overflow: "hidden", marginTop: 8 }} role="group" aria-label="Boundary lengths">
        {[...N]
          .sort((a, b) => b.km - a.km)
          .map((n) => (
            <button
              key={n.id}
              type="button"
              title={`${n.name} ${n.km} km`}
              onClick={() => (setDist(null), setNb(n.id))}
              style={{
                flex: n.km,
                background: n.color,
                border: 0,
                color: "#fff",
                font: "700 11px var(--font)",
                cursor: "pointer",
                opacity: nb && nb !== n.id ? 0.45 : 1,
              }}
            >
              {n.km > 300 ? `${n.name.split(" ")[0]} ${Math.round((n.km / total) * 100)}%` : ""}
            </button>
          ))}
      </div>
    </DiagramFrame>
  );
}

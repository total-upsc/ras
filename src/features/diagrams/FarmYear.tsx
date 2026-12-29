import { useState } from "react";
import { DiagramFrame, usePhone, type DiagramProps } from "./Frame";

type Season = "Kharif" | "Rabi" | "Zaid";
const COLOR: Record<Season, string> = { Kharif: "#5fa84f", Rabi: "#e0b13a", Zaid: "#e0762f" };
// grow: 0 = seed, 1 = ripe
interface Month {
  name: string;
  crop: Season;
  grow: number;
  job: string;
}
const YEAR: Month[] = [
  { name: "June", crop: "Kharif", grow: 0.08, job: "First rain. Sow bajra, moth, guar." },
  { name: "July", crop: "Kharif", grow: 0.3, job: "Sowing ends. The rain does the watering." },
  { name: "August", crop: "Kharif", grow: 0.7, job: "Fields are green." },
  { name: "September", crop: "Kharif", grow: 1, job: "Cutting begins. Winter is near, so the name is SIYALU." },
  { name: "October", crop: "Rabi", grow: 0.08, job: "Last kharif is cut. Sow mustard and gram." },
  { name: "November", crop: "Rabi", grow: 0.25, job: "Sow wheat. The soil is cool." },
  { name: "December", crop: "Rabi", grow: 0.45, job: "Wells and canals give water." },
  { name: "January", crop: "Rabi", grow: 0.65, job: "MAWATH, light winter rain, is gold for wheat." },
  { name: "February", crop: "Rabi", grow: 0.85, job: "Mustard is ripe and yellow." },
  { name: "March", crop: "Rabi", grow: 1, job: "Cutting begins. Summer is near, so the name is UNALU. Sow zaid now." },
  { name: "April", crop: "Zaid", grow: 0.5, job: "Last wheat is cut. Watermelon grows, only with irrigation." },
  { name: "May", crop: "Zaid", grow: 1, job: "Melon and cucumber are picked. It ends by June." },
];
const LOCAL: Record<Season, string> = { Kharif: "Kharif = siyalu", Rabi: "Rabi = unalu", Zaid: "Zaid" };

/** One field through the farm year, June to May. */
export default function FarmYear(_: DiagramProps) {
  const [at, setAt] = useState(0);
  const phone = usePhone();
  const m = YEAR[at]!;
  const h = m.crop === "Zaid" ? 14 + m.grow * 16 : 16 + m.grow * 92;
  const rain = at <= 2;
  const size = phone ? 25 : 18;
  return (
    <DiagramFrame
      title="The farm year"
      info={
        <span>
          <strong>
            {m.name}, {LOCAL[m.crop]}.
          </strong>{" "}
          {m.job}
        </span>
      }
    >
      <svg viewBox="0 0 600 270" role="img" aria-label={`Field in ${m.name}`} style={{ borderRadius: 12 }}>
        <rect width="600" height="270" fill="var(--sea)" opacity={rain ? 0.8 : 0.4} />
        {rain ? (
          <g stroke="#8fc3ea" strokeWidth="2.5" opacity="0.8">
            {Array.from({ length: 26 }, (_x, i) => (
              <path key={i} d={`M${i * 23 + 12},${64 + ((i * 37) % 70)} l-5,16`} />
            ))}
          </g>
        ) : (
          <circle cx="540" cy="52" r={m.crop === "Zaid" ? 28 : 20} fill="#f0b429" />
        )}
        <rect y="212" width="600" height="58" fill="var(--thar)" />
        {Array.from({ length: 20 }, (_x, i) => {
          const x = 20 + i * 29.5;
          return m.crop === "Zaid" ? (
            <g key={i}>
              <path d={`M${x - 12},214 q12,-${h} 24,0`} stroke="#4f8f45" strokeWidth="4" fill="none" />
              {m.grow === 1 && i % 2 === 0 && <ellipse cx={x} cy="212" rx="13" ry="9" fill="#2f7a45" stroke="#a9d08a" strokeWidth="2" />}
            </g>
          ) : (
            <g key={i} style={{ transition: "all 0.4s" }}>
              <path d={`M${x},214 V${214 - h}`} stroke={m.grow === 1 ? "#c9a24a" : "#5fa84f"} strokeWidth="4" />
              <path d={`M${x},${214 - h * 0.4} l10,-9 M${x},${214 - h * 0.6} l-10,-9`} stroke={m.grow === 1 ? "#c9a24a" : "#5fa84f"} strokeWidth="3" />
              {m.grow > 0.6 && <ellipse cx={x} cy={214 - h} rx="5" ry="13" fill={m.crop === "Rabi" ? "#f0c53a" : "#a8763e"} />}
            </g>
          );
        })}
        <text x="18" y="38" className="svg-label" style={{ fontSize: size, strokeWidth: 4 }}>
          {m.name}
        </text>
        <text x="300" y="250" textAnchor="middle" className="svg-label" style={{ fontSize: size, strokeWidth: 4 }}>
          {m.grow < 0.1 ? "Sowing time" : m.grow === 1 ? "Cutting time" : "Growing"}
        </text>
      </svg>
      <input
        type="range"
        min={0}
        max={11}
        value={at}
        aria-label="Month"
        onChange={(e) => setAt(Number(e.target.value))}
        style={{ width: "100%", marginTop: 12 }}
      />
      <div style={{ display: "flex", gap: 3, marginTop: 6 }}>
        {YEAR.map((y, i) => (
          <button
            key={y.name}
            type="button"
            aria-label={y.name}
            aria-pressed={at === i}
            onClick={() => setAt(i)}
            style={{
              flex: 1,
              minWidth: 0,
              padding: "6px 0",
              border: `2px solid ${at === i ? "var(--ink)" : "transparent"}`,
              borderRadius: 6,
              background: COLOR[y.crop],
              color: "#1c1c1c",
              font: "inherit",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {y.name[0]}
          </button>
        ))}
      </div>
      <div className="row" style={{ marginTop: 8 }}>
        {(Object.keys(COLOR) as Season[]).map((s) => (
          <span key={s} className="chip">
            <span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 3, background: COLOR[s], marginRight: 6 }} />
            {s}
          </span>
        ))}
      </div>
    </DiagramFrame>
  );
}

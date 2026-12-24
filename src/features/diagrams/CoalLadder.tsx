import { useState } from "react";
import { DiagramFrame, usePhone, type DiagramProps } from "./Frame";

const STEPS = [
  { name: "Peat", carbon: "under 40%", c: 35, color: "#8a6a3f", text: "Dead plants, just buried. Wet, and burns with much smoke." },
  { name: "Lignite", carbon: "40-55%", c: 48, color: "#6b4426", text: "BROWN coal. RAJASTHAN stops here: its coal is young, of Tertiary age." },
  { name: "Bituminous", carbon: "60-80%", c: 70, color: "#33302f", text: "Black coal, the most used in India. Jharia and Raniganj, not Rajasthan." },
  { name: "Anthracite", carbon: "over 80%, best 90-95%", c: 92, color: "#15161a", text: "Hard and shiny, the BEST coal. Burns with a blue flame." },
] as const;

/** Bury a forest deeper and deeper: peat, lignite, bituminous, anthracite. */
export default function CoalLadder(_: DiagramProps) {
  const phone = usePhone();
  const [i, setI] = useState(0);
  const s = STEPS[i]!;
  const f = { fontSize: phone ? 25 : 16, strokeWidth: phone ? 6 : 4 };
  const top = 70 + i * 48; // depth of the seam
  const thick = 58 - i * 11;
  return (
    <DiagramFrame
      title="From forest to coal"
      hint={phone ? undefined : "Idea picture, not to scale"}
      info={
        <span>
          <strong>
            {s.name}: carbon {s.carbon}.
          </strong>{" "}
          {s.text}
        </span>
      }
    >
      <svg viewBox="0 0 600 300" role="img" aria-label={`${s.name}, ${s.carbon} carbon`} style={{ borderRadius: 10, background: "var(--surface-2)" }}>
        <rect x={0} y={62} width={400} height={238} fill="#c9a877" />
        {["#d8bd8e", "#b9925f", "#a57f52"].slice(0, i).map((c, k) => (
          <rect key={c} x={0} y={62 + k * 48} width={400} height={48} fill={c} />
        ))}
        {[40, 110, 180, 250, 320].map((x) => (
          <path key={x} d={`M${x + 20},62 v-24 m-14,4 l14,-26 14,26Z`} fill="#4f8f58" stroke="#6b4426" strokeWidth={3} />
        ))}
        <rect x={0} width={400} style={{ y: top, height: thick, transition: "all .6s" }} fill={s.color} />
        {i > 0 && [80, 200, 320].map((x) => <path key={x} d={`M${x},${top - 26} v16 m-7,-7 l7,9 7,-9`} fill="none" stroke="var(--bad)" strokeWidth={4} />)}
        <text x={200} y={top + thick / 2 + f.fontSize / 3} textAnchor="middle" className="svg-label" style={f}>
          {s.name}
        </text>
        <rect x={455} y={40} width={70} height={210} rx={8} fill="var(--surface)" stroke="var(--line)" strokeWidth={2} />
        <rect x={455} width={70} rx={8} style={{ y: 250 - s.c * 2.1, height: s.c * 2.1, transition: "all .6s" }} fill={s.color} />
        <text x={490} y={28} textAnchor="middle" className="svg-label" style={f}>
          Carbon
        </text>
        <text x={490} y={284} textAnchor="middle" className="svg-label" style={f}>
          {i === 0 ? "<40%" : i === 3 ? ">80%" : s.carbon}
        </text>
      </svg>
      <div className="row" style={{ marginTop: 8, gap: 8 }}>
        <button type="button" className="btn small primary" disabled={i === 3} onClick={() => setI(i + 1)}>
          Bury deeper
        </button>
        <button type="button" className="btn small" disabled={i === 0} onClick={() => setI(0)}>
          Start again
        </button>
        {i === 1 && <span className="chip good">Rajasthan is here</span>}
      </div>
    </DiagramFrame>
  );
}

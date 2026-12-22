import { useState } from "react";
import { DiagramFrame, Seg, usePhone, type DiagramProps } from "./Frame";

type Kind = "loo" | "dust" | "cyclone";
const INFO: Record<Kind, [string, string]> = {
  loo: ["LOO = ADVECTION", "Hot, dry west wind moving SIDEWAYS on May-June afternoons. Most in Barmer. It RAISES the temperature: heat stroke."],
  dust: ["DUST STORM = CONVECTION", "Hot air RISES and lifts dust; cooler air rushes in. Sri Ganganagar, ~27 days a year. Temperature FALLS afterwards."],
  cyclone: ["SAND CYCLONE (bhabhulya)", "Very LOW pressure in the centre, high around it: the air SPINS and lifts a column of sand. Most in Bikaner."],
};

/** How the three hot-season winds move: sideways, upwards, round and round. */
export default function HotWinds(_: DiagramProps) {
  const phone = usePhone();
  const [k, setK] = useState<Kind>("loo");
  const f = { fontSize: phone ? 24 : 13, strokeWidth: phone ? 7 : 4 };
  return (
    <DiagramFrame
      title="Loo, dust storm, sand cyclone"
      info={
        <span>
          <strong>{INFO[k][0]}</strong> - {INFO[k][1]}
        </span>
      }
    >
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg<Kind>
          label="Wind"
          value={k}
          onChange={setK}
          options={[
            ["loo", "Loo"],
            ["dust", "Dust storm"],
            ["cyclone", "Sand cyclone"],
          ]}
        />
      </div>
      <svg viewBox="0 0 600 250" role="img" aria-label={INFO[k][0]}>
        <defs>
          <marker id="hw" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0,0L10,5L0,10Z" fill="var(--lava)" />
          </marker>
        </defs>
        <rect width={600} height={250} rx={8} fill="#f3dfb8" />
        <circle cx={540} cy={42} r={24} fill="#f0b429" />
        <path d="M0,215 Q100,186 210,210 T420,206 T600,200 V250 H0Z" fill="#d6a55a" />
        {k === "loo" &&
          [80, 120, 160].map((y, i) => (
            <path
              key={y}
              d={`M40,${y} q60,-16 120,0 t120,0 t120,0 t90,0`}
              fill="none"
              stroke="var(--lava)"
              strokeWidth={6}
              strokeDasharray="26 12"
              markerEnd="url(#hw)"
            >
              <animate attributeName="stroke-dashoffset" from="76" to="0" dur={`${1 + i * 0.2}s`} repeatCount="indefinite" />
            </path>
          ))}
        {k === "dust" && (
          <>
            {[230, 300, 370].map((x) => (
              <line key={x} x1={x} x2={x} y1={196} y2={60} stroke="var(--lava)" strokeWidth={6} strokeDasharray="20 10" markerEnd="url(#hw)">
                <animate attributeName="stroke-dashoffset" from="60" to="0" dur="1s" repeatCount="indefinite" />
              </line>
            ))}
            {[
              [40, 190],
              [560, 410],
            ].map(([a, b]) => (
              <line key={a} x1={a} x2={b} y1={186} y2={186} stroke="var(--info)" strokeWidth={6} strokeDasharray="20 10">
                <animate attributeName="stroke-dashoffset" from="60" to="0" dur="1s" repeatCount="indefinite" />
              </line>
            ))}
            {Array.from({ length: 22 }, (_v, i) => (
              <circle key={i} cx={210 + ((i * 47) % 190)} cy={190} r={3 + (i % 3)} fill="#9a6b30">
                <animate attributeName="cy" from="195" to="45" dur={`${1.6 + (i % 5) * 0.3}s`} begin={`${(i % 7) * 0.2}s`} repeatCount="indefinite" />
              </circle>
            ))}
            <text x={100} y={168} textAnchor="middle" className="svg-label" style={f}>
              cooler air in
            </text>
          </>
        )}
        {k === "cyclone" && (
          <>
            {Array.from({ length: 7 }, (_v, i) => (
              <ellipse
                key={i}
                cx={300}
                cy={196 - i * 24}
                rx={22 + i * 13}
                ry={7 + i * 1.5}
                fill="none"
                stroke="#9a6b30"
                strokeWidth={6}
                strokeDasharray={`${26 + i * 8} 14`}
              >
                <animate attributeName="stroke-dashoffset" from={`${(40 + i * 8) * 2}`} to="0" dur="1s" repeatCount="indefinite" />
              </ellipse>
            ))}
            <text x={300} y={134} textAnchor="middle" className="svg-label" style={f}>
              LOW
            </text>
            <text x={90} y={134} textAnchor="middle" className="svg-label" style={f}>
              HIGH
            </text>
            <text x={490} y={134} textAnchor="middle" className="svg-label" style={f}>
              HIGH
            </text>
          </>
        )}
        <text x={16} y={32} className="svg-label" style={f}>
          {{ loo: "sideways →", dust: "upwards ↑", cyclone: "round and round ↻" }[k]}
        </text>
      </svg>
    </DiagramFrame>
  );
}

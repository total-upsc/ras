import { useState } from "react";
import { DiagramFrame, Seg, usePhone, type DiagramProps } from "./Frame";

type Side = "left" | "right";

/** Cut across the IGNP: water runs down to the right by itself, but must be pumped up to the left. */
export default function LiftLab(_: DiagramProps) {
  const phone = usePhone();
  const [side, setSide] = useState<Side>("right");
  const [gate, setGate] = useState(false);
  const [pump, setPump] = useState(false);
  const left = side === "left";
  const wet = gate && (!left || pump);
  const f = { fontSize: phone ? 22 : 14, strokeWidth: phone ? 6 : 4 };
  const start = (s: Side) => {
    setSide(s);
    setGate(false);
    setPump(false);
  };
  const crops = (x0: number, y: number, ok: boolean) =>
    [0, 1, 2, 3, 4].map((k) => (
      <path
        key={k}
        d={`M${x0 + k * 30},${y} v-22 m0,8 q-9,-2 -10,-11 m10,11 q9,-2 10,-11`}
        fill="none"
        stroke={ok ? "#5cb85c" : "#b89a5a"}
        strokeWidth={4}
        strokeLinecap="round"
        style={{ transition: "stroke .8s" }}
      />
    ));
  const flow = (d: string) => (
    <path d={d} fill="none" stroke="#5fb8ec" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="14 9">
      <animate attributeName="stroke-dashoffset" from="46" to="0" dur="1s" repeatCount="indefinite" />
    </path>
  );
  return (
    <DiagramFrame
      title="Why does the left side need lifts?"
      controls={
        <Seg<Side>
          label="Side of the canal"
          value={side}
          onChange={start}
          options={[
            ["left", "Left"],
            ["right", "Right"],
          ]}
        />
      }
      info={
        <span>
          {!gate ? (
            <>
              <strong>{left ? "Left side." : "Right side."}</strong> The field is {left ? "HIGHER" : "LOWER"} than the canal. What will happen when the gate
              opens?
            </>
          ) : left && !pump ? (
            <>
              <strong>The water stops.</strong> It cannot climb to the higher field. Start the pump.
            </>
          ) : left ? (
            <>
              <strong>This is a LIFT canal.</strong> The pump pushes the water up. The IGNP has 7 of them, all on the LEFT.
            </>
          ) : (
            <>
              <strong>No pump needed.</strong> Water runs down by itself. This is a BRANCH: 8 of the 9 are on the RIGHT.
            </>
          )}
        </span>
      }
    >
      <svg viewBox="0 0 600 290" role="img" aria-label="Cut across the canal with high land on the left and low land on the right" style={{ borderRadius: 10 }}>
        <rect width={600} height={290} fill="var(--surface-2)" />
        <path d="M0,96 H176 L236,168 H252 L268,212 H338 L354,168 H372 L420,232 H600 V290 H0Z" fill="var(--thar)" />
        <path d="M258,184 H348 L338,212 H268Z" fill="#3f97d6" />
        {crops(28, 96, wet && left)}
        {crops(444, 232, wet && !left)}
        {gate && !left && flow("M350,172 H372 L420,228 H590")}
        {gate && left && !pump && flow("M256,176 L238,166")}
        {gate && left && pump && flow("M254,178 L238,164 L180,92 H12")}
        <rect x={left ? 236 : 352} y={gate ? 132 : 150} width={13} height={34} rx={3} fill="var(--ink-2)" style={{ transition: "y .5s" }} />
        {left && gate && (
          <g>
            <circle cx={214} cy={140} r={19} fill={pump ? "var(--accent)" : "var(--ink-3)"} stroke="var(--surface)" strokeWidth={3} />
            <path d="M214,128 V152 M202,140 H226" stroke="var(--surface)" strokeWidth={5} strokeLinecap="round">
              {pump && <animateTransform attributeName="transform" type="rotate" from="0 214 140" to="360 214 140" dur="1.2s" repeatCount="indefinite" />}
            </path>
          </g>
        )}
        <text x={90} y={52} textAnchor="middle" className="svg-label" style={f}>
          LEFT: higher
        </text>
        <text x={303} y={250} textAnchor="middle" className="svg-label" style={f}>
          IGNP
        </text>
        <text x={510} y={184} textAnchor="middle" className="svg-label" style={f}>
          RIGHT: lower
        </text>
      </svg>
      <div className="row" style={{ marginTop: 8 }}>
        <button type="button" className="btn small" disabled={!gate} onClick={() => start(side)}>
          Reset
        </button>
        <span className="spacer" />
        {!gate ? (
          <button type="button" className="btn small primary" onClick={() => setGate(true)}>
            Open the gate
          </button>
        ) : left && !pump ? (
          <button type="button" className="btn small primary" onClick={() => setPump(true)}>
            Start the pump
          </button>
        ) : (
          <button type="button" className="btn small primary" onClick={() => start(left ? "right" : "left")}>
            Try the {left ? "right" : "left"} side
          </button>
        )}
      </div>
    </DiagramFrame>
  );
}

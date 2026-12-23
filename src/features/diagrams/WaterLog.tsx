import { useState } from "react";
import { DiagramFrame, Seg, usePhone, type DiagramProps } from "./Frame";

type Way = "flood" | "drip";
const FULL = 5;

/** Too much canal water lifts the groundwater and brings up salt; trees, gypsum and drip put it right. */
export default function WaterLog(_: DiagramProps) {
  const phone = usePhone();
  const [way, setWay] = useState<Way>("flood");
  const [level, setLevel] = useState(0);
  const [salt, setSalt] = useState(0);
  const [trees, setTrees] = useState(false);
  const [msg, setMsg] = useState<[string, string]>(["Dry desert field.", "The groundwater is deep. Give it canal water."]);
  const wetland = level >= FULL;
  const crop = wetland || salt >= 2 ? "#a5673f" : level === 0 ? "#b89a5a" : salt ? "#b5b04a" : "#5cb85c";
  const f = { fontSize: phone ? 22 : 14, strokeWidth: phone ? 6 : 4 };
  const water = () => {
    if (way === "drip") {
      if (level === 0) setLevel(1);
      return setMsg(["Drip: drop by drop.", "Water goes only to the roots, so the groundwater does not rise."]);
    }
    const next = Math.min(FULL, level + (trees ? 1 : 2));
    setLevel(next);
    if (next >= FULL) {
      setSalt(Math.min(3, salt + 1));
      setMsg(["WATERLOGGING (sem).", "Water has reached the roots. They cannot breathe, and salt comes up with it."]);
    } else
      setMsg(next < 3 ? ["Good crop.", "The field turns green, but extra water sinks down."] : ["Be careful.", "The groundwater is rising with every flood."]);
  };
  const y = 262 - level * 27;
  return (
    <DiagramFrame
      title="Too much of a good thing"
      controls={
        <Seg<Way>
          label="Way of watering"
          value={way}
          onChange={setWay}
          options={[
            ["flood", "Flood"],
            ["drip", "Drip"],
          ]}
        />
      }
      info={
        <span>
          <strong>{msg[0]}</strong> {msg[1]}
        </span>
      }
    >
      <svg viewBox="0 0 600 290" role="img" aria-label="Cut through a field with groundwater below" style={{ borderRadius: 10 }}>
        <rect width={600} height={290} fill="var(--surface-2)" />
        <rect y={124} width={600} height={166} fill="var(--thar)" />
        <rect x={0} width={600} height={170} fill="#3f97d6" opacity={0.75} style={{ transform: `translateY(${y}px)`, transition: "transform 1s" }} />
        <rect y={120} width={600} height={salt * 5} fill="#ffffff" style={{ transition: "height .8s" }} />
        {Array.from({ length: 11 }, (_x, k) => (
          <g key={k} fill="none" strokeWidth={5} strokeLinecap="round" style={{ transition: "stroke .8s" }} stroke={crop}>
            <path d={wetland || salt >= 2 ? `M${40 + k * 40},122 q2,-20 14,-24` : `M${40 + k * 40},122 v-36 m0,14 q-12,-3 -13,-16 m13,16 q12,-3 13,-16`} />
            <path d={`M${40 + k * 40},126 v20 m0,-8 l-7,10 m7,-10 l7,10`} strokeWidth={2.5} opacity={0.7} />
          </g>
        ))}
        {trees &&
          [500, 545, 585].map((x) => (
            <g key={x}>
              <path d={`M${x},124 V54 M${x},126 V200 M${x},160 l-12,22 M${x},160 l12,22`} stroke="#8a6a45" strokeWidth={6} strokeLinecap="round" />
              <ellipse cx={x} cy={48} rx={17} ry={36} fill="#3f8f5b" />
            </g>
          ))}
        {trees && (
          <path d="M522,190 V96" stroke="#5fb8ec" strokeWidth={5} strokeDasharray="8 8">
            <animate attributeName="stroke-dashoffset" from="32" to="0" dur="1s" repeatCount="indefinite" />
          </path>
        )}
        <text x={16} y={278} className="svg-label" style={f}>
          Groundwater
        </text>
        {salt > 0 && (
          <text x={16} y={40} className="svg-label" style={f}>
            Salt on top
          </text>
        )}
      </svg>
      <div className="row" style={{ marginTop: 8, gap: 8 }}>
        <button type="button" className="btn small primary" onClick={water}>
          Water it
        </button>
        <button
          type="button"
          className="btn small"
          disabled={trees && level < 3}
          onClick={() => {
            setTrees(true);
            setLevel(Math.max(1, level - 3));
            setMsg(["Safeda trees drink a lot.", "They pull the groundwater down again. Indo-Dutch programme."]);
          }}
        >
          Safeda trees
        </button>
        <button
          type="button"
          className="btn small"
          disabled={!salt}
          onClick={() => {
            setSalt(0);
            setMsg(["Gypsum cures the salt.", wetland ? "But the water is still high. Plant trees too." : "The crop can grow again."]);
          }}
        >
          Gypsum
        </button>
        <button
          type="button"
          className="btn small"
          onClick={() => {
            setLevel(0);
            setSalt(0);
            setTrees(false);
            setMsg(["Dry desert field.", "The groundwater is deep. Give it canal water."]);
          }}
        >
          Reset
        </button>
      </div>
    </DiagramFrame>
  );
}

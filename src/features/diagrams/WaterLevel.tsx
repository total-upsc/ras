import { useState } from "react";
import { DiagramFrame, usePhone, type DiagramProps } from "./Frame";

const CLASSES = [
  { name: "Safe", rule: "below 70", blocks: 36, color: "#3f9d6b" },
  { name: "Semi-critical", rule: "70 to 90", blocks: 27, color: "#d6b03a" },
  { name: "Critical", rule: "90 to 100", blocks: 23, color: "#e0862f" },
  { name: "Over-exploited", rule: "above 100", blocks: 213, color: "#d1495b" },
];

/** Rain puts 100 in; the slider says how much the pumps take out. */
export default function WaterLevel(_: DiagramProps) {
  const phone = usePhone();
  const [out, setOut] = useState(60);
  const k = out < 70 ? 0 : out <= 90 ? 1 : out <= 100 ? 2 : 3;
  const c = CLASSES[k]!;
  const top = Math.min(284, 130 + Math.max(0, out - 50) * 1.4);
  const dry = top > 262;
  const f = { fontSize: phone ? 22 : 14, strokeWidth: phone ? 6 : 4 };
  return (
    <DiagramFrame
      title="The water account"
      info={
        <span>
          <strong>
            {out} out, 100 in: {c.name.toUpperCase()}.
          </strong>{" "}
          {out > 100
            ? `Every year ${out - 100} more goes out than comes in. ${dry ? "The well is DRY." : "The level falls."}`
            : out > 90
              ? "Almost all the rain water is used up."
              : out >= 70
                ? "Still in balance, but the level is falling."
                : "Rain fills it again every year."}{" "}
          {c.blocks} of 302 blocks are here.
        </span>
      }
    >
      <svg viewBox="0 0 600 300" role="img" aria-label="A well with rain above and groundwater below" style={{ borderRadius: 10 }}>
        <rect width={600} height={300} fill="var(--surface-2)" />
        <rect y={100} width={600} height={200} fill="var(--thar)" />
        <rect width={600} height={200} fill="#3f97d6" opacity={0.8} style={{ transform: `translateY(${top}px)`, transition: "transform .5s" }} />
        <rect x={384} y={92} width={36} height={170} fill="var(--surface)" />
        <clipPath id="well-hole">
          <rect x={384} y={92} width={36} height={170} />
        </clipPath>
        <g clipPath="url(#well-hole)">
          <rect x={384} width={36} height={200} fill="#5fb8ec" style={{ transform: `translateY(${top}px)`, transition: "transform .5s" }} />
        </g>
        <g stroke="#5fb8ec" strokeWidth={5} strokeLinecap="round" strokeDasharray="9 12">
          {[60, 100, 140, 180, 220].map((x) => (
            <path key={x} d={`M${x + 8},34 L${x - 6},96`}>
              <animate attributeName="stroke-dashoffset" from="42" to="0" dur="1s" repeatCount="indefinite" />
            </path>
          ))}
        </g>
        <path d="M402,250 V66 H520 V92" fill="none" stroke="var(--ink-3)" strokeWidth={9} strokeLinejoin="round" />
        {!dry && (
          <path d="M402,250 V66 H520 V96" fill="none" stroke="#8fd0f7" strokeWidth={2 + out / 40} strokeDasharray="10 9">
            <animate attributeName="stroke-dashoffset" from="38" to="0" dur={`${Math.max(0.3, 90 / out)}s`} repeatCount="indefinite" />
          </path>
        )}
        <text x={140} y={24} textAnchor="middle" className="svg-label" style={f}>
          Rain: 100 in
        </text>
        <text x={470} y={48} textAnchor="middle" className="svg-label" style={f}>
          Pump: {out} out
        </text>
      </svg>
      <div className="row" style={{ marginTop: 10 }}>
        <input
          type="range"
          min={30}
          max={180}
          value={out}
          aria-label="Water taken out for every 100 of rain"
          onChange={(e) => setOut(Number(e.target.value))}
          style={{ flex: 1, minWidth: 140 }}
        />
        <button type="button" className="btn small" onClick={() => setOut(147)}>
          Rajasthan now
        </button>
      </div>
      <div className="grid grid-2" style={{ gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 10 }}>
        {CLASSES.map((x, i) => (
          <div
            key={x.name}
            style={{
              padding: "6px 10px",
              borderRadius: 8,
              background: "var(--surface-2)",
              borderLeft: `6px solid ${x.color}`,
              opacity: i === k ? 1 : 0.45,
              transition: "opacity .3s",
            }}
          >
            <strong>{x.name}</strong>
            <div className="muted" style={{ fontSize: 13 }}>
              {x.rule}: {x.blocks} blocks
            </div>
          </div>
        ))}
      </div>
    </DiagramFrame>
  );
}

import { useState } from "react";
import { DiagramFrame, Seg, usePhone, type DiagramProps } from "./Frame";

const BED = "M70,96 L130,96 C170,96 180,196 300,196 C420,196 430,96 470,96 L530,96 V300 H70Z";
const HOLE = "M126,97 H474 C430,90 420,196 300,196 C180,196 170,90 126,90Z";

/** Rain fills the lake with a little salt; the sun takes only the water. Open an outlet and the salt leaves. */
export default function SaltLake(_: DiagramProps) {
  const phone = usePhone();
  const [open, setOpen] = useState(false);
  const [wet, setWet] = useState(true);
  const [salt, setSalt] = useState(1);
  const [years, setYears] = useState(1);
  const grade = salt >= 5 ? 3 : salt >= 3 ? 2 : salt >= 2 ? 1 : 0;
  const color = ["#3f97d6", "#66a3c4", "#93b0b4", "#c2b6ab"][grade]!;
  const name = ["Fresh", "A little salty", "Salty", "Very salty"][grade]!;
  const start = (o: boolean) => {
    setOpen(o);
    setWet(true);
    setSalt(1);
    setYears(1);
  };
  const next = () => {
    if (wet) return setWet(false);
    setWet(true);
    setYears(years + 1);
    setSalt(open ? 1 : Math.min(6, salt + 1));
  };
  const f = { fontSize: phone ? 21 : 13, strokeWidth: phone ? 6 : 4 };
  const crust = !open && !wet ? 3 + salt * 3 : 0;
  return (
    <DiagramFrame
      title="Make a salt lake"
      controls={
        <Seg<"closed" | "open">
          label="Outlet"
          value={open ? "open" : "closed"}
          onChange={(v) => start(v === "open")}
          options={[
            ["closed", "No outlet"],
            ["open", "Outlet"],
          ]}
        />
      }
      info={
        <span>
          <strong>
            Year {years}, {wet ? "rain" : "summer"}: {name.toLowerCase()}.
          </strong>{" "}
          {open
            ? wet
              ? "Water comes in and also goes out, and it takes the salt along. This is how a lake stays FRESH."
              : "The water is low, but there is little salt to leave behind."
            : wet
              ? years === 1
                ? "Streams bring water with a little salt. Now bring the sun."
                : "New water comes, and all the old salt is still here."
              : "The sun takes the WATER only. The salt stays, and more climbs up from the mica-schist."}
        </span>
      }
    >
      <svg viewBox="0 0 600 300" role="img" aria-label="Cut through a lake with no outlet" style={{ borderRadius: 10 }}>
        <rect width={600} height={300} fill="var(--surface-2)" />
        <circle cx={300} cy={34} r={wet ? 0 : 20} fill="#f2b33d" style={{ transition: "r .6s" }} />
        <clipPath id="salt-hole">
          <path d={HOLE} />
        </clipPath>
        <path d="M0,96 H130 V300 H0Z M470,96 H600 V300 H470Z" fill="var(--thar)" />
        <path d={BED} fill="var(--thar)" />
        <rect y={232} width={600} height={68} fill="var(--ink-3)" opacity={0.75} />
        <g clipPath="url(#salt-hole)">
          <rect
            x={100}
            y={0}
            width={400}
            height={200}
            fill={color}
            style={{ transform: `translateY(${wet ? 104 : 164}px)`, transition: "transform 1.2s, fill 1.2s" }}
          />
          <path
            d="M126,90 C170,90 180,196 300,196 C420,196 430,90 474,90"
            fill="none"
            stroke="#ffffff"
            strokeWidth={crust * 2}
            style={{ transition: "stroke-width 1.2s" }}
          />
        </g>
        {wet && (
          <g stroke="#3f97d6" strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="10 12">
            <path d="M10,84 Q80,82 150,104">
              <animate attributeName="stroke-dashoffset" from="44" to="0" dur="1s" repeatCount="indefinite" />
            </path>
            <path d={open ? "M450,104 Q520,82 592,92" : "M590,84 Q520,82 450,104"}>
              <animate attributeName="stroke-dashoffset" from="44" to="0" dur="1s" repeatCount="indefinite" />
            </path>
          </g>
        )}
        {!wet &&
          [220, 260, 300, 340, 380].map((x) => (
            <path key={x} d={`M${x},150 q8,-14 0,-28 t0,-28`} fill="none" stroke="#e0862f" strokeWidth={4} strokeLinecap="round" strokeDasharray="8 8">
              <animate attributeName="stroke-dashoffset" from="32" to="0" dur="1.2s" repeatCount="indefinite" />
            </path>
          ))}
        {!wet &&
          [230, 265, 300, 335, 370].map((x) => (
            <path key={x} d={`M${x},240 V204`} stroke="#ffffff" strokeWidth={4} strokeDasharray="5 6">
              <animate attributeName="stroke-dashoffset" from="22" to="0" dur="1s" repeatCount="indefinite" />
            </path>
          ))}
        <text x={300} y={274} textAnchor="middle" className="svg-label" style={f}>
          MICA-SCHIST rock (salty)
        </text>
        <text x={wet ? 14 : 300} y={wet ? 68 : 76} textAnchor={wet ? "start" : "middle"} className="svg-label" style={f}>
          {wet ? "water + a little salt" : "only water goes up"}
        </text>
        {wet && (
          <text x={586} y={68} textAnchor="end" className="svg-label" style={f}>
            {open ? "goes out" : "no way out"}
          </text>
        )}
      </svg>
      <div style={{ marginTop: 10 }}>
        <div style={{ height: 14, borderRadius: 7, background: "var(--surface-2)", overflow: "hidden" }} aria-hidden>
          <div style={{ width: `${(salt / 6) * 100}%`, height: "100%", background: grade > 1 ? "#d1604d" : "#3f97d6", transition: "width .8s" }} />
        </div>
        <div className="row" style={{ marginTop: 8 }}>
          <span>
            Salt in the lake: <strong>{name}</strong>
          </span>
          <span className="spacer" />
          <button type="button" className="btn small" onClick={() => start(open)}>
            Reset
          </button>
          <button type="button" className="btn small primary" onClick={next}>
            {wet ? "Bring the sun" : "Bring the rain"}
          </button>
        </div>
      </div>
    </DiagramFrame>
  );
}

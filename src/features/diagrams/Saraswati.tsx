import { useState } from "react";
import { INDIA_FRAME, INDIA_RIVERS, INDIA_STATES } from "@/content/geo/maps.generated";
import { project } from "@/content/geo/types";
import { Compass, DiagramFrame, Seg, type DiagramProps, usePhone } from "./Frame";

type Phase = "before" | "after";

const line = (pts: [number, number][]) =>
  pts
    .map(([lon, lat], i) => {
      const [x, y] = project(INDIA_FRAME, lon, lat);
      return `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join("");

// Ghaggar-Hakra: the dry channel taken as the old Saraswati (drawn by hand).
const SARASWATI = line([
  [77.3, 30.7],
  [76.85, 30.45],
  [76.3, 30.05],
  [75.6, 29.75],
  [75.0, 29.55],
  [74.3, 29.62],
  [73.6, 29.35],
  [72.85, 29.1],
  [72.1, 28.45],
  [71.3, 27.4],
  [70.7, 26.1],
  [70.2, 24.8],
]);
// Old links that once fed it (stylised): Sutlej southward, Yamuna westward.
const SUTLEJ_OLD = line([
  [76.55, 31.0],
  [76.2, 30.5],
  [75.9, 29.95],
]);
const YAMUNA_OLD = line([
  [77.6, 30.45],
  [77.3, 30.6],
]);

const [x0, y0] = project(INDIA_FRAME, 68.3, 33.2);
const [x1, y1] = project(INDIA_FRAME, 80.2, 23.4);
const VIEW = `${x0.toFixed(0)} ${y0.toFixed(0)} ${(x1 - x0).toFixed(0)} ${(y1 - y0).toFixed(0)}`;
const at = (lon: number, lat: number) => project(INDIA_FRAME, lon, lat);

/** Before/after the tectonic shift: how the Saraswati lost its water. */
export default function Saraswati({ props }: DiagramProps) {
  const [phase, setPhase] = useState<Phase>(props?.phase === "after" ? "after" : "before");
  const before = phase === "before";
  const phone = usePhone();
  const scale = (x1 - x0) / 600;
  const [kx, ky] = at(74.13, 29.47);
  const [px, py] = at(81.88, 25.43);

  return (
    <DiagramFrame
      title="The lost Saraswati"
      controls={
        <Seg<Phase>
          label="Time"
          value={phase}
          onChange={setPhase}
          options={[
            ["before", "Before the shift"],
            ["after", "After"],
          ]}
        />
      }
      info={
        before ? (
          <span>
            Himalayan, snow-fed Saraswati flows through north-west Rajasthan; the <strong>Sutlej</strong> and <strong>Yamuna</strong> feed it. Harappan towns
            like Kalibangan grow on its banks.
          </span>
        ) : (
          <span>
            Tectonic shift: <strong>Sutlej → west</strong> (Indus), <strong>Yamuna → east</strong> (Ganga). No glacier water → the Saraswati dries to the{" "}
            <strong>Ghaggar</strong>; its sand forms dunes and the Thar spreads.
          </span>
        )
      }
    >
      <svg viewBox={VIEW} role="img" aria-label="North-west India rivers before and after the Saraswati dried">
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="var(--surface)" />
        {INDIA_STATES.map((s) => (
          <path
            key={s.name}
            d={s.d}
            fill={s.name === "Rajasthan" ? (before ? "#e9e2c4" : "var(--thar)") : "var(--surface-2)"}
            fillOpacity={s.name === "Rajasthan" ? 0.7 : 1}
            stroke="var(--line)"
            strokeWidth={1.2 * scale}
            style={{ transition: "fill .6s" }}
          />
        ))}
        {(["Indus", "Ravi", "Beas", "Ganga", "Chambal"] as const).map(
          (r) => INDIA_RIVERS[r] && <path key={r} d={INDIA_RIVERS[r]} fill="none" stroke="var(--tethys)" strokeWidth={1.6 * scale} opacity={0.75} />,
        )}
        {/* Sutlej and Yamuna: today's courses only after the shift */}
        {INDIA_RIVERS.Sutlej && (
          <path
            d={INDIA_RIVERS.Sutlej}
            fill="none"
            stroke="var(--tethys)"
            strokeWidth={(before ? 1.2 : 2.6) * scale}
            opacity={before ? 0.25 : 1}
            style={{ transition: "all .6s" }}
          />
        )}
        {INDIA_RIVERS.Yamuna && (
          <path
            d={INDIA_RIVERS.Yamuna}
            fill="none"
            stroke="var(--tethys)"
            strokeWidth={(before ? 1.2 : 2.6) * scale}
            opacity={before ? 0.25 : 1}
            style={{ transition: "all .6s" }}
          />
        )}
        <path d={SUTLEJ_OLD} fill="none" stroke="var(--tethys)" strokeWidth={2.6 * scale} opacity={before ? 1 : 0} style={{ transition: "opacity .6s" }} />
        <path d={YAMUNA_OLD} fill="none" stroke="var(--tethys)" strokeWidth={2.6 * scale} opacity={before ? 1 : 0} style={{ transition: "opacity .6s" }} />
        <path
          d={SARASWATI}
          fill="none"
          stroke={before ? "var(--tethys)" : "#b08a45"}
          strokeWidth={(before ? 4.5 : 3) * scale}
          strokeDasharray={before ? undefined : `${6 * scale} ${5 * scale}`}
          strokeLinecap="round"
          style={{ transition: "all .6s" }}
        />
        <g style={{ font: `600 ${12 * scale}px var(--font)` }}>
          <text {...xy(at(71.2, 28.1))} className="svg-label" style={{ fontSize: (phone ? 22 : 13) * scale, fill: before ? "var(--tethys)" : "#8a6a2c" }}>
            {before ? "SARASWATI" : "Ghaggar (dry)"}
          </text>
          <text {...xy(at(75.0, 31.4))} className="svg-label" style={{ fontSize: (phone ? 21 : 11) * scale }}>
            Sutlej {before ? "" : phone ? "←" : "← west"}
          </text>
          <text {...xy(at(78.0, 29.6))} className="svg-label" style={{ fontSize: (phone ? 21 : 11) * scale }}>
            Yamuna {before ? "" : phone ? "→" : "→ east"}
          </text>
          <text {...xy(at(70.4, 30.6))} className="svg-label" style={{ fontSize: (phone ? 21 : 11) * scale }}>
            Indus
          </text>
          <text {...xy(at(73.0, 26.0))} className="svg-label" style={{ fontSize: (phone ? 21 : 12) * scale, opacity: 0.6 }}>
            RAJASTHAN
          </text>
        </g>
        <circle cx={kx} cy={ky} r={5 * scale} fill="var(--accent)" stroke="var(--surface)" strokeWidth={1.5 * scale} />
        <text x={kx + 7 * scale} y={ky + (phone ? 20 : 14) * scale} className="svg-label" style={{ fontSize: (phone ? 21 : 11) * scale }}>
          Kalibangan
        </text>
        {px < x1 && (
          <text x={px} y={py} className="svg-small">
            Prayagraj
          </text>
        )}
        <g transform={`translate(${x1 - 30 * scale},${y0 + 36 * scale}) scale(${scale})`}>
          <Compass x={0} y={0} />
        </g>
      </svg>
    </DiagramFrame>
  );
}

const xy = ([x, y]: [number, number]) => ({ x, y });

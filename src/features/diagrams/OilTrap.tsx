import { useState } from "react";
import { DiagramFrame, usePhone, type DiagramProps } from "./Frame";

const SPOTS = [70, 185, 300, 415, 530];
const GAS_END = 172;
const OIL_END = 214;
const THICK = 74;
/** top of the sandstone, just under the cap rock */
const roof = (x: number) => 140 + ((x - 300) / 230) ** 2 * 125;
const XS = Array.from({ length: 61 }, (_, i) => i * 10);
const band = (up: (x: number) => number, down: (x: number) => number) =>
  `M${XS.map((x) => `${x},${up(x)}`).join(" L")} L${[...XS]
    .reverse()
    .map((x) => `${x},${down(x)}`)
    .join(" L")}Z`;
const SAND = band(roof, (x) => roof(x) + THICK);
const CAP = band((x) => roof(x) - 26, roof);
const hit = (x: number) => (roof(x) < GAS_END ? "gas" : roof(x) < OIL_END ? "oil" : "water");
const TEXT = {
  gas: ["Jackpot: GAS first, then OIL below it.", "This is the top of the arch, right under the cap rock."],
  oil: ["OIL!", "But not the top. The company would move to the middle, where there is gas and more oil."],
  water: ["Only WATER.", "Water is heavy, so it stays on the low sides. Oil and gas have moved up."],
} as const;

/** Choose where to drill: oil and gas float up and stop under the cap rock. */
export default function OilTrap(_: DiagramProps) {
  const phone = usePhone();
  const [spot, setSpot] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const f = { fontSize: phone ? 25 : 16, strokeWidth: phone ? 6 : 4 };
  const x = spot === null ? null : SPOTS[spot]!;
  const found = x === null ? null : hit(x);
  const layers = (
    <g clipPath="url(#oil-sand)">
      <rect x={0} y={100} width={600} height={GAS_END - 100} fill="#e8dc7a" />
      <rect x={0} y={GAS_END} width={600} height={OIL_END - GAS_END} fill="#2b2d33" />
      <rect x={0} y={OIL_END} width={600} height={200} fill="#4d9fd8" />
    </g>
  );
  return (
    <DiagramFrame
      title="Where would you drill?"
      hint={phone ? undefined : "Idea picture, not to scale"}
      info={
        found ? (
          <span>
            <strong>{TEXT[found][0]}</strong> {TEXT[found][1]}
          </span>
        ) : (
          <span className="muted">Oil is lighter than water. Gas is lighter than oil. The grey cap rock lets nothing pass.</span>
        )
      }
    >
      <svg
        viewBox="0 0 600 340"
        role="img"
        aria-label="Cut through the ground with an arch of rock"
        style={{ borderRadius: 10, background: "var(--surface-2)" }}
      >
        <defs>
          <clipPath id="oil-sand">
            <path d={SAND} />
          </clipPath>
          {x !== null && (
            <clipPath id="oil-hole">
              <rect x={x - 13} y={0} width={26} height={roof(x) + THICK - 6} />
            </clipPath>
          )}
        </defs>
        <rect x={0} y={70} width={600} height={270} fill="#c9a877" />
        <path d={SAND} fill="#e7cf9c" />
        {open && layers}
        <path d={CAP} fill="#7b7f88" />
        {x !== null && (
          <g>
            <rect x={x - 5} y={70} width={10} height={roof(x) - 70} fill="var(--surface)" stroke="var(--ink-2)" strokeWidth={1.5} />
            <g clipPath="url(#oil-hole)">{layers}</g>
            <path d={`M${x - 20},70 L${x},14 L${x + 20},70 M${x - 13},50 H${x + 13} M${x - 7},32 H${x + 7}`} fill="none" stroke="var(--ink)" strokeWidth={4} />
          </g>
        )}
        {SPOTS.map((sx, i) => (
          <g key={sx} className="hot" onClick={() => setSpot(i)}>
            <rect x={sx - 45} y={0} width={90} height={110} fill="transparent" />
            <circle cx={sx} cy={86} r={phone ? 19 : 14} fill={spot === i ? "var(--accent)" : "var(--surface)"} stroke="var(--ink-2)" strokeWidth={2} />
            <text
              x={sx}
              y={86 + (phone ? 8 : 5)}
              textAnchor="middle"
              pointerEvents="none"
              fill={spot === i ? "#fff" : "var(--ink)"}
              fontSize={phone ? 24 : 15}
              fontWeight={700}
            >
              {"ABCDE"[i]}
            </text>
          </g>
        ))}
        {open &&
          (
            [
              ["Gas", 300, 163],
              ["Oil", 300, 201],
              ["Water", 95, 322],
              ["Cap rock", 300, 128],
            ] as const
          ).map(
            ([t, tx, ty]) =>
              !(phone && t === "Cap rock") && (
                <text key={t} x={spot === 2 && tx === 300 ? 350 : tx} y={ty + (phone ? 4 : 0)} textAnchor="middle" className="svg-label" style={f}>
                  {t}
                </text>
              ),
          )}
      </svg>
      <div className="row" style={{ marginTop: 8, gap: 8 }}>
        {SPOTS.map((sx, i) => (
          <button key={sx} type="button" className="chip" aria-pressed={spot === i} onClick={() => setSpot(i)}>
            Drill {"ABCDE"[i]}
          </button>
        ))}
        <button type="button" className="btn small" disabled={spot === null} onClick={() => setOpen(!open)}>
          {open ? "Hide inside" : "See inside"}
        </button>
      </div>
    </DiagramFrame>
  );
}

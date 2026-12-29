import { useEffect, useRef, useState } from "react";
import { clamp01, DiagramFrame, lerp, type DiagramProps, usePhone } from "./Frame";

type Land = "A" | "G";
interface Piece {
  id: string;
  name: string;
  land: Land;
  /** outline drawn around (0,0) */
  shape: string;
  /** [x, y, rotation] at 250 Ma (Pangaea), ~150 Ma (split), today */
  at: [[number, number, number], [number, number, number], [number, number, number]];
  note: string;
}

// Stylised outlines - shapes are recognisable, not survey-accurate.
const PIECES: Piece[] = [
  {
    id: "nam",
    name: "North America",
    land: "A",
    shape: "M-45,-40 L10,-45 L40,-25 L30,5 L5,25 L-5,45 L-20,30 L-35,0 Z",
    at: [
      [246, 122, 25],
      [205, 86, 10],
      [120, 100, 0],
    ],
    note: "Angaraland (Laurasia) → North America.",
  },
  {
    id: "eur",
    name: "Europe",
    land: "A",
    shape: "M-28,-18 L5,-25 L28,-12 L22,10 L0,18 L-22,12 Z",
    at: [
      [300, 114, 15],
      [292, 76, 5],
      [300, 88, 0],
    ],
    note: "Angaraland → Europe.",
  },
  {
    id: "nas",
    name: "North Asia",
    land: "A",
    shape: "M-50,-25 L20,-32 L60,-18 L52,10 L10,22 L-40,14 Z",
    at: [
      [364, 112, 10],
      [392, 74, 4],
      [415, 86, 0],
    ],
    note: "Angaraland → North (Central/East) Asia.",
  },
  {
    id: "sam",
    name: "South America",
    land: "G",
    shape: "M-20,-38 L18,-30 L30,-8 L12,25 L-2,48 L-10,25 L-25,-10 Z",
    at: [
      [250, 180, -30],
      [214, 218, -15],
      [168, 222, 0],
    ],
    note: "Gondwanaland → South America.",
  },
  {
    id: "afr",
    name: "Africa",
    land: "G",
    shape: "M-35,-35 L20,-38 L38,-10 L28,25 L5,48 L-10,30 L-38,-5 Z",
    at: [
      [300, 178, -10],
      [298, 210, -5],
      [302, 178, 0],
    ],
    note: "Gondwanaland → Africa.",
  },
  {
    id: "ind",
    name: "India",
    land: "G",
    shape: "M-14,-16 L16,-16 L10,6 L0,22 L-10,6 Z",
    at: [
      [346, 194, 60],
      [372, 236, 30],
      [384, 142, 0],
    ],
    note: "Gondwanaland → India's Peninsular plateau. It drifted north, closed the Tethys and pushed up the Himalaya. Rajasthan's G part (Aravalli, Hadoti) came with this block.",
  },
  {
    id: "aus",
    name: "Australia",
    land: "G",
    shape: "M-28,-16 L18,-20 L30,0 L20,18 L-20,18 L-30,2 Z",
    at: [
      [376, 228, 40],
      [418, 270, 20],
      [478, 238, 0],
    ],
    note: "Gondwanaland → Australia.",
  },
  {
    id: "ant",
    name: "Antarctica",
    land: "G",
    shape: "M-55,-12 L40,-18 L60,0 L30,14 L-40,14 Z",
    at: [
      [318, 250, 0],
      [320, 300, 0],
      [322, 318, 0],
    ],
    note: "Gondwanaland → Antarctica (your notes missed it - it is the 7th continent).",
  },
];

function placeAt(p: Piece, t: number): [number, number, number] {
  const [a, b, c] = p.at;
  const [from, to, u] = t < 0.5 ? [a, b, t / 0.5] : [b, c, (t - 0.5) / 0.5];
  return [lerp(from[0], to[0], u), lerp(from[1], to[1], u), lerp(from[2], to[2], u)];
}

const STAGES = [
  { t: 0, label: "~250 Ma: Pangaea + Panthalassa" },
  { t: 0.5, label: "~150 Ma: Angaraland | Tethys | Gondwanaland" },
  { t: 1, label: "Today: 7 continents, Himalaya" },
];

/** Time slider: Pangaea splits, the Tethys opens, India drifts north and closes it. */
export default function Drift({ props }: DiagramProps) {
  const [t, setT] = useState(typeof props?.at === "number" ? (props.at as number) : 0);
  const [sel, setSel] = useState<Piece | null>(null);
  const [playing, setPlaying] = useState(false);
  const phone = usePhone();
  const raf = useRef<number>();

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const step = (now: number) => {
      const dt = (now - last) / 6000;
      last = now;
      setT((x) => {
        const n = x + dt;
        if (n >= 1) {
          setPlaying(false);
          return 1;
        }
        return n;
      });
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current!);
  }, [playing]);

  const ma = Math.round(250 * (1 - t));
  const eur = placeAt(PIECES[1]!, t);
  const afr = placeAt(PIECES[4]!, t);
  const ind = placeAt(PIECES[5]!, t);
  // Tethys: a sea between the northern and southern lands, squeezed shut as India arrives.
  const tethysOpen = clamp01(t < 0.5 ? t / 0.35 : 1 - (t - 0.6) / 0.35);
  const tethysY = (eur[1] + 22 + Math.min(afr[1], ind[1]) - 30) / 2;
  const himalaya = clamp01((t - 0.82) / 0.15);

  return (
    <DiagramFrame
      title="Continental drift (Wegener, 1912)"
      hint="Drag time · tap a landmass"
      controls={
        <button type="button" className="btn small" onClick={() => (t >= 1 ? (setT(0), setPlaying(true)) : setPlaying((p) => !p))}>
          {playing ? "Pause" : t >= 1 ? "Replay" : "Play"}
        </button>
      }
      info={
        sel ? (
          <span>
            <strong>{sel.name}</strong> -{" "}
            <span className={`chip ${sel.land === "G" ? "warn" : "info"}`}>{sel.land === "G" ? "Gondwanaland (south)" : "Angaraland (north)"}</span> {sel.note}
          </span>
        ) : (
          <span className="muted">
            Brown = Gondwanaland (south) · grey-green = Angaraland (north). Remember Gondwana as <strong>SAAAI</strong>: S America, Africa, Australia,
            Antarctica, India.
          </span>
        )
      }
    >
      <svg viewBox="0 0 600 350" role="img" aria-label={`World ${ma} million years ago`}>
        <rect width="600" height="350" rx="10" fill="var(--sea)" />
        <text x="20" y="30" className="svg-label" style={{ fontSize: phone ? 22 : 15 }}>
          {ma > 0 ? `${ma} million years ago` : "Today"}
        </text>
        {t < 0.3 && (
          <text x="40" y="320" className="svg-label" style={{ opacity: 1 - t / 0.3, fontStyle: "italic", fontSize: phone ? 21 : 14, fill: "var(--info)" }}>
            PANTHALASSA (one super-ocean)
          </text>
        )}
        {t > 0.85 && (
          <text
            x={phone ? 16 : 30}
            y={phone ? 176 : 200}
            className="svg-label"
            style={{ opacity: (t - 0.85) / 0.15, fontStyle: "italic", fill: "var(--info)", fontSize: phone ? 22 : undefined }}
          >
            {phone ? "Pacific" : "Pacific (main remnant of Panthalassa)"}
          </text>
        )}
        {tethysOpen > 0.02 && (
          <g opacity={tethysOpen}>
            <ellipse cx={360} cy={tethysY} rx={110} ry={6 + 14 * tethysOpen} fill="var(--tethys)" opacity={0.45} />
            <text x={360} y={tethysY + (phone ? 8 : 4)} textAnchor="middle" className="svg-label" style={{ fill: "var(--tethys)", fontSize: phone ? 22 : 13 }}>
              TETHYS SEA
            </text>
          </g>
        )}
        {PIECES.map((p) => {
          const [x, y, r] = placeAt(p, t);
          const on = sel?.id === p.id;
          return (
            <g key={p.id} transform={`translate(${x},${y}) rotate(${r})`} className="hot" onClick={() => setSel(on ? null : p)}>
              <path
                d={p.shape}
                fill={p.land === "G" ? "var(--gondwana-soft)" : "#c9d3c0"}
                stroke={p.land === "G" ? "var(--gondwana)" : "#62705a"}
                strokeWidth={on ? 3 : 1.5}
              />
              {(t > 0.8 || on) && (
                <text textAnchor="middle" dy={4} transform={`rotate(${-r})`} className="svg-small" style={{ fontSize: phone ? 20 : 10, fontWeight: 700 }}>
                  {p.name}
                </text>
              )}
            </g>
          );
        })}
        {himalaya > 0 && (
          <g transform={`translate(${ind[0]},${ind[1] - 18})`} opacity={himalaya}>
            {[-24, -12, 0, 12, 24].map((dx) => (
              <path key={dx} d={`M${dx - 7},0 L${dx},${-12 * himalaya} L${dx + 7},0Z`} fill="#fff" stroke="var(--ink-2)" />
            ))}
            <text
              x={phone ? 38 : 0}
              y={phone ? 0 : -18}
              textAnchor={phone ? "start" : "middle"}
              className="svg-small"
              style={{ fontWeight: 700, fontSize: phone ? 21 : undefined }}
            >
              Himalaya
            </text>
          </g>
        )}
        {t > (phone ? 0.3 : 0.2) && t < 0.75 && (
          <>
            <text x={300} y={phone ? 58 : 40} textAnchor="middle" className="svg-label" style={{ fill: "#4e5c47", fontSize: phone ? 21 : undefined }}>
              ANGARALAND / LAURASIA (north)
            </text>
            <text x={300} y={340} textAnchor="middle" className="svg-label" style={{ fill: "var(--gondwana)", fontSize: phone ? 21 : undefined }}>
              GONDWANALAND (south)
            </text>
          </>
        )}
        {t < 0.15 && (
          <text x={300} y={70} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 24 : 16, opacity: 1 - t / 0.15 }}>
            PANGAEA
          </text>
        )}
      </svg>
      <input type="range" min={0} max={1} step={0.005} value={t} onChange={(e) => (setPlaying(false), setT(Number(e.target.value)))} aria-label="Time" />
      <div className="row" style={{ justifyContent: "space-between" }}>
        {STAGES.map((s) => (
          <button key={s.t} type="button" className="chip" aria-pressed={Math.abs(t - s.t) < 0.02} onClick={() => (setPlaying(false), setT(s.t))}>
            {s.label}
          </button>
        ))}
      </div>
    </DiagramFrame>
  );
}

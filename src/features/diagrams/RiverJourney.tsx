import { useMemo, useState } from "react";
import { INTO, JOURNEYS, RIVER_LINES, SYSTEMS, type Pt } from "@/content/geo/rivers";
import { DiagramFrame, PickChips, PhoneLabel, usePhone, type DiagramProps } from "./Frame";
import { KIND, Land, nearest, P, riverPoints, StopMark, toLine, upTo, useGlide } from "./riverDraw";

/** Zoomed map of one river: float from source to end, stop by stop. */
export default function RiverJourney({ props }: DiagramProps) {
  const phone = usePhone();
  const j = JOURNEYS[(props?.river as string) ?? "luni"] ?? JOURNEYS.luni!;
  const [i, setI] = useState(0);
  const [trib, setTrib] = useState<string | null>(null);
  const many = j.main.length > 1;
  const map = useMemo(() => {
    const mains = j.line ? [j.line.map(P)] : j.main.map(riverPoints);
    const stops = j.stops.map((s) => P(s.at));
    // zoom to the river, its stops and the side rivers, with room for names
    const small = j.tribs
      .filter(([n]) => INTO[n] && j.main.concat("Kalisindh", "Jawai", "Som").includes(INTO[n]!) && n !== "Banas")
      .flatMap(([n]) => riverPoints(n));
    const all: Pt[] = [...mains.flat(), ...stops, ...small];
    let [x0, x1] = [Math.min(...all.map((p) => p[0])), Math.max(...all.map((p) => p[0]))];
    let [y0, y1] = [Math.min(...all.map((p) => p[1])), Math.max(...all.map((p) => p[1]))];
    const pad = Math.max(x1 - x0, y1 - y0) * 0.12;
    [x0, x1, y0, y1] = [x0 - pad, x1 + pad, y0 - pad, y1 + pad];
    const w = Math.max(x1 - x0, (y1 - y0) * 1.25);
    const h = Math.max(y1 - y0, w * 0.56);
    return { mains, stops, at: stops.map((p) => nearest(mains[0]!, p).t), box: [(x0 + x1 - w) / 2, (y0 + y1 - h) / 2, w, h] as const };
  }, [j]);
  const [x0, y0, w, h] = map.box;
  const u = w / 600;
  // stops are listed in travel order, so a stop off the river never sends the boat back
  const t = useGlide(many ? 0 : Math.max(...map.at.slice(0, i + 1)), 900);
  const done = upTo(map.mains[0]!, t);
  const boat = done[done.length - 1]!;
  const stop = j.stops[i]!;
  const color = j.color ?? SYSTEMS[RIVER_LINES[j.main[0]!]!.system].color;
  const last = j.stops.length - 1;
  const go = (n: number) => {
    setI(n);
    setTrib(null);
  };
  const tribNote = j.tribs.find(([n]) => n === trib);
  const tropic = P([72, 23.5])[1];
  const label = (p: Pt, text: string, size: number, key?: string) => {
    const half = text.length * size * 0.29;
    return (
      <text
        key={key}
        x={Math.max(x0 + half, Math.min(x0 + w - half, p[0]))}
        y={p[1]}
        textAnchor="middle"
        className="svg-label"
        pointerEvents="none"
        style={{ fontSize: size, strokeWidth: size / 4 }}
      >
        {text}
      </text>
    );
  };

  // side-river names go where they fit; one with no room shows when tapped
  const taken: [number, number, number, number][] = [];
  const claim = (p: Pt, text: string, size: number) => {
    const half = text.length * size * 0.29;
    const x = Math.max(x0 + half, Math.min(x0 + w - half, p[0]));
    const b: (typeof taken)[number] = [x - half, p[1] - size, x + half, p[1] + size * 0.3];
    if (taken.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])) return false;
    taken.push(b);
    return true;
  };
  if (!trib) claim([map.stops[i]![0], map.stops[i]![1] + 30 * u], stop.name, 17 * u);
  map.stops.forEach((p) => taken.push([p[0] - 9 * u, p[1] - 9 * u, p[0] + 9 * u, p[1] + 9 * u]));
  const spots = j.tribs.flatMap(([n]) => {
    if (n === trib) return [];
    const at = [0.3, 0.12, 0.5, 0, 0.68, 0.85].map((f) => upTo(riverPoints(n), f).slice(-1)[0]!).find((p) => claim(p, n, 12 * u));
    return at ? [[n, at] as const] : [];
  });

  return (
    <DiagramFrame
      title={j.title}
      info={
        tribNote ? (
          <span>
            <strong>{tribNote[0]}</strong> - {tribNote[1]}.
          </span>
        ) : (
          <span>
            <strong>
              {KIND[stop.kind][0]}: {stop.name}
            </strong>{" "}
            - {stop.text}
          </span>
        )
      }
    >
      <svg viewBox={`${x0} ${y0} ${w} ${h}`} role="img" aria-label={j.title} style={{ maxHeight: 440, borderRadius: 10, background: "var(--sea)" }}>
        <Land u={u} />
        {j.main[0] === "Mahi" && (
          <>
            <line x1={x0} x2={x0 + w} y1={tropic} y2={tropic} stroke="var(--bad)" strokeWidth={2 * u} strokeDasharray={`${10 * u} ${7 * u}`} />
            {label([x0 + w * 0.17, tropic - 7 * u], "Tropic of Cancer", (phone ? 22 : 13) * u)}
          </>
        )}
        {j.tribs.map(([n]) => {
          const pts = riverPoints(n);
          const on = trib === n;
          return (
            <g key={n} className="hot" onClick={() => setTrib(on ? null : n)}>
              <polyline points={toLine(pts)} fill="none" stroke="transparent" strokeWidth={26 * u} />
              <polyline
                points={toLine(pts)}
                fill="none"
                stroke={on ? "var(--accent)" : SYSTEMS[RIVER_LINES[n]!.system].color}
                strokeWidth={(on ? 6 : phone ? 3.5 : 2.5) * u}
                strokeLinejoin="round"
                strokeLinecap="round"
                opacity={on ? 1 : 0.7}
              />
            </g>
          );
        })}
        {map.mains.map((pts, k) => {
          const on = many && (k === i || i === last);
          return (
            <polyline
              key={k}
              points={toLine(pts)}
              fill="none"
              stroke={color}
              strokeWidth={(on ? 9 : 5) * u}
              strokeLinejoin="round"
              strokeLinecap="round"
              opacity={many ? (on ? 1 : 0.5) : 0.45}
              strokeDasharray={on ? `${14 * u} ${9 * u}` : undefined}
              pointerEvents="none"
            >
              {on && <animate attributeName="stroke-dashoffset" from={46 * u} to="0" dur="1.2s" repeatCount="indefinite" />}
            </polyline>
          );
        })}
        {!many && (
          <polyline points={toLine(done)} fill="none" stroke={color} strokeWidth={9 * u} strokeLinejoin="round" strokeLinecap="round" pointerEvents="none" />
        )}
        {!phone && spots.map(([n, at]) => label(at, n, 12 * u, n))}
        {j.stops.map((s, k) => (
          <g key={s.name} className="hot" onClick={() => go(k)}>
            <circle cx={map.stops[k]![0]} cy={map.stops[k]![1]} r={24 * u} fill="transparent" />
            <StopMark kind={s.kind} x={map.stops[k]![0]} y={map.stops[k]![1]} r={(k === i ? 13 : phone ? 10 : 8) * u} />
          </g>
        ))}
        {!many && (
          <g transform={`translate(${boat[0]},${boat[1]}) scale(${u * (phone ? 1.5 : 1.1)})`} pointerEvents="none">
            <path d="M-13,-13 H13 L8,-5 H-8Z" fill="var(--accent)" stroke="var(--surface)" strokeWidth={1.5} />
            <path d="M0,-14 V-32 L12,-17 H0" fill="var(--surface)" stroke="var(--accent)" strokeWidth={2} />
          </g>
        )}
        {phone && !trib && (
          <PhoneLabel
            x={map.stops[i]![0]}
            y={map.stops[i]![1] + (many ? 0 : map.stops[i]![1] - y0 < 90 * u ? 58 * u : -42 * u)}
            text={stop.name}
            left={x0}
            right={x0 + w}
          />
        )}
        {phone && trib && (
          <PhoneLabel
            x={upTo(riverPoints(trib), 0.4).slice(-1)[0]![0]}
            y={upTo(riverPoints(trib), 0.4).slice(-1)[0]![1]}
            text={trib}
            left={x0}
            right={x0 + w}
          />
        )}
        {!phone && !trib && label([map.stops[i]![0], map.stops[i]![1] + 30 * u], stop.name, 17 * u)}
        {!phone && trib && label(upTo(riverPoints(trib), 0.4).slice(-1)[0]!, trib, 17 * u)}
      </svg>
      <div className="row" style={{ marginTop: 8 }}>
        <button type="button" className="btn small" disabled={i === 0} onClick={() => go(i - 1)}>
          Back
        </button>
        <span className="faint">
          {i + 1} / {last + 1}
        </span>
        <span className="spacer" />
        <button type="button" className="btn small primary" onClick={() => go(i === last ? 0 : i + 1)}>
          {i === last ? "Start again" : "Next"}
        </button>
      </div>
      {phone && j.tribs.length > 0 && <PickChips items={j.tribs.map(([n]) => [n, n])} value={trib} onPick={setTrib} />}
    </DiagramFrame>
  );
}

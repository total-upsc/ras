import { useState } from "react";
import { DiagramFrame, lerp, Seg, usePhone, type DiagramProps } from "./Frame";

type View = "sun" | "sea" | "height" | "mountains" | "breeze";
const T = (phone: boolean) => ({ fontSize: phone ? 24 : 13, strokeWidth: phone ? 7 : 4 });

function Sun({ phone }: { phone: boolean }) {
  const [lat, setLat] = useState(27);
  const tilt = (lat * Math.PI) / 180;
  const beam = 70;
  const patch = beam / Math.cos(tilt);
  const share = Math.round(Math.cos(tilt) * 100);
  const place =
    lat < 10 ? "Equator side" : lat >= 23 && lat <= 30 ? "RAJASTHAN" : lat < 23 ? "South India side" : lat < 60 ? "Europe side" : "Towards the pole";
  const [cx, cy] = [330, 170];
  const [dx, dy] = [Math.sin(tilt), Math.cos(tilt)];
  const at = (s: number): [number, number] => [cx + dy * s, cy - dx * s];
  const [a, b] = [at(-patch / 2), at(patch / 2)];
  return (
    <>
      <svg viewBox="0 0 600 260" role="img" aria-label="Straight and slant sun rays">
        <circle cx={330} cy={6} r={34} fill="#f0b429" />
        {[-1, -0.5, 0, 0.5, 1].map((k) => {
          const x = cx + (k * beam) / 2;
          return <line key={k} x1={x} y1={46} x2={x} y2={cy - ((x - cx) / dy) * dx} stroke="#f0b429" strokeWidth={3} />;
        })}
        <line x1={at(-230)[0]} y1={at(-230)[1]} x2={at(230)[0]} y2={at(230)[1]} stroke="var(--aravalli)" strokeWidth={10} strokeLinecap="round" />
        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="var(--lava)" strokeWidth={10} opacity={Math.max(0.25, share / 100)} />
        <text x={16} y={30} className="svg-label" style={T(phone)}>
          {place}, {lat}°
        </text>
        <text x={16} y={phone ? 62 : 56} className="svg-label" style={T(phone)}>
          heat per area: {share}%
        </text>
      </svg>
      <input type="range" min={0} max={75} value={lat} onChange={(e) => setLat(Number(e.target.value))} aria-label="Latitude" />
      <div className="diagram-info">
        <strong>Same sunlight, bigger patch.</strong> At a low latitude the rays are STRAIGHT and heat a small area. At a high latitude they are SLANT and
        spread out, so it is cooler. (Sun shown over the equator.)
      </div>
    </>
  );
}

function Sea({ phone }: { phone: boolean }) {
  const [d, setD] = useState(0);
  const f = d / 100;
  const hot = Math.round(lerp(33, 46, f));
  const cold = Math.round(lerp(19, 4, f));
  const x = lerp(170, 540, f);
  const y = (t: number) => 190 - t * 3.3;
  return (
    <>
      <svg viewBox="0 0 600 250" role="img" aria-label="Temperature range from coast to inland">
        <path d="M0,205 H140 V250 H0Z" fill="var(--sea)" />
        <path d="M140,205 H600 V250 H140Z" fill="var(--thar)" />
        <path d={`M140,${y(33)} L540,${y(46)} L540,${y(4)} L140,${y(19)}Z`} fill="var(--accent-soft)" />
        <line x1={x} x2={x} y1={y(hot)} y2={y(cold)} stroke="var(--accent)" strokeWidth={8} strokeLinecap="round" />
        <text x={Math.min(x + 12, 500)} y={y(hot) - 6} textAnchor={f > 0.7 ? "end" : "start"} className="svg-label" style={T(phone)}>
          hottest ~{hot}°
        </text>
        <text x={Math.min(x + 12, 500)} y={y(cold) - 2} textAnchor={f > 0.7 ? "end" : "start"} className="svg-label" style={T(phone)}>
          coldest ~{cold}°
        </text>
        <text x={70} y={233} textAnchor="middle" className="svg-label" style={T(phone)}>
          SEA
        </text>
        <text x={540} y={233} textAnchor="middle" className="svg-label" style={T(phone)}>
          Jaisalmer
        </text>
      </svg>
      <input type="range" min={0} max={100} value={d} onChange={(e) => setD(Number(e.target.value))} aria-label="Distance from the sea" />
      <div className="diagram-info">
        <strong>{f < 0.35 ? "Near the sea: mild" : f < 0.7 ? "Going inland" : "Far inland: extreme"}</strong> - range ~{hot - cold} °C. Water heats and cools
        slowly, so the sea works like an AC. Far from it the climate is CONTINENTAL. (Example values.)
      </div>
    </>
  );
}

function Height({ phone }: { phone: boolean }) {
  const [h, setH] = useState(200);
  const temp = (44 - ((h - 200) / 1000) * 6.5).toFixed(1);
  const y = 225 - (h / 1722) * 170;
  const x = lerp(60, 430, h / 1722);
  return (
    <>
      <svg viewBox="0 0 600 250" role="img" aria-label="Temperature falls with height">
        <path d="M0,250 V210 L60,205 L190,175 L280,165 L430,55 L520,150 L600,190 V250Z" fill="var(--aravalli)" />
        <line x1={0} x2={600} y1={225} y2={225} stroke="var(--info)" strokeDasharray="7 6" />
        <text x={595} y={243} textAnchor="end" className="svg-label" style={T(phone)}>
          mean sea level
        </text>
        <text x={440} y={38} textAnchor="middle" className="svg-label" style={T(phone)}>
          Guru Shikhar 1,722 m
        </text>
        <line x1={x} x2={x} y1={y} y2={225} stroke="var(--ink)" strokeDasharray="3 4" />
        <circle cx={x} cy={y} r={11} fill="var(--accent)" stroke="var(--surface)" strokeWidth={3} />
        <text x={Math.max(20, x - 40)} y={y - 20} className="svg-label" style={{ fontSize: phone ? 30 : 20, strokeWidth: 4 }}>
          {temp} °C
        </text>
      </svg>
      <input type="range" min={200} max={1722} value={h} onChange={(e) => setH(Number(e.target.value))} aria-label="Height above sea level" />
      <div className="diagram-info">
        <strong>{h.toLocaleString("en-IN")} m</strong> - starting from 44 °C in the plains (200 m). Every 1 km up = 6.5 °C cooler: the NORMAL LAPSE RATE.
      </div>
    </>
  );
}

function Mountains({ phone }: { phone: boolean }) {
  const [par, setPar] = useState(false);
  return (
    <>
      <svg viewBox="0 0 600 250" role="img" aria-label={par ? "Wind parallel to the Aravalli" : "Wind across the Western Ghats"}>
        <defs>
          <marker id="cl-w" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0,0L10,5L0,10Z" fill="var(--info)" />
          </marker>
        </defs>
        <rect width={600} height={250} rx={8} fill="var(--land)" />
        {par ? (
          <g transform="rotate(-24 300 125)">
            <ellipse cx={300} cy={125} rx={210} ry={20} fill="var(--aravalli)" />
            {[70, 180].map((y) => (
              <line key={y} x1={120} x2={470} y1={y} y2={y} stroke="var(--info)" strokeWidth={5} strokeDasharray="16 8" markerEnd="url(#cl-w)">
                <animate attributeName="stroke-dashoffset" from="48" to="0" dur="1.2s" repeatCount="indefinite" />
              </line>
            ))}
          </g>
        ) : (
          <>
            <rect x={0} y={215} width={250} height={35} fill="var(--sea)" />
            <path d="M250,250 L345,70 L440,250Z" fill="var(--aravalli)" />
            {[0, 1].map((k) => (
              <path
                key={k}
                d={`M20,${190 - k * 40} H${225 - k * 5} Q290,${180 - k * 40} 335,${56 - k * 26} `}
                fill="none"
                stroke="var(--info)"
                strokeWidth={5}
                strokeDasharray="16 8"
                markerEnd="url(#cl-w)"
              >
                <animate attributeName="stroke-dashoffset" from="48" to="0" dur="1.2s" repeatCount="indefinite" />
              </path>
            ))}
            {Array.from({ length: 9 }, (_v, k) => (
              <line
                key={k}
                x1={255 + (k % 5) * 15}
                x2={250 + (k % 5) * 15}
                y1={92 + (k % 3) * 22}
                y2={106 + (k % 3) * 22}
                stroke="var(--info)"
                strokeWidth={3}
                strokeLinecap="round"
              >
                <animate attributeName="opacity" values="0;1;0" dur="1s" begin={`${k * 0.11}s`} repeatCount="indefinite" />
              </line>
            ))}
            <text x={510} y={200} textAnchor="middle" className="svg-label" style={T(phone)}>
              dry side
            </text>
          </>
        )}
        <text x={16} y={30} className="svg-label" style={T(phone)}>
          {par ? "ARAVALLI (from above)" : "WESTERN GHATS (side view)"}
        </text>
      </svg>
      <div className="row" style={{ marginTop: 8 }}>
        <Seg<"across" | "parallel">
          label="Mountain"
          value={par ? "parallel" : "across"}
          onChange={(v) => setPar(v === "parallel")}
          options={[
            ["across", "Western Ghats"],
            ["parallel", "Aravalli"],
          ]}
        />
      </div>
      <div className="diagram-info">
        {par ? (
          <span>
            <strong>PARALLEL to the wind.</strong> The Arabian Sea branch slides along the Aravalli. Nothing lifts the air, so west Rajasthan stays dry.
          </span>
        ) : (
          <span>
            <strong>ACROSS the wind.</strong> Wet air must climb, it cools, and it pours on the windward side.
          </span>
        )}
      </div>
    </>
  );
}

function Breeze({ phone }: { phone: boolean }) {
  const [night, setNight] = useState(false);
  return (
    <>
      <svg viewBox="0 0 600 250" role="img" aria-label={night ? "Land breeze at night" : "Sea breeze by day"}>
        <defs>
          <marker id="cl-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0,0L10,5L0,10Z" fill="var(--accent)" />
          </marker>
        </defs>
        <rect width={600} height={250} rx={8} fill={night ? "#26324a" : "#cfe6f5"} />
        <circle cx={70} cy={44} r={24} fill={night ? "#e8e6d8" : "#f0b429"} />
        <rect y={190} width={310} height={60} fill="#3f86b5" />
        <path d="M310,190 H600 V250 H310Z" fill="#c79a5f" />
        <line
          x1={night ? 410 : 190}
          x2={night ? 190 : 410}
          y1={165}
          y2={165}
          stroke="var(--accent)"
          strokeWidth={8}
          strokeDasharray="18 9"
          markerEnd="url(#cl-b)"
        >
          <animate attributeName="stroke-dashoffset" from="54" to="0" dur="1.1s" repeatCount="indefinite" />
        </line>
        <text x={150} y={120} textAnchor="middle" className="svg-label" style={T(phone)}>
          {night ? "warm: LOW" : "cool: HIGH"}
        </text>
        <text x={455} y={120} textAnchor="middle" className="svg-label" style={T(phone)}>
          {night ? "cool: HIGH" : "hot: LOW"}
        </text>
        <text x={150} y={227} textAnchor="middle" className="svg-label" style={T(phone)}>
          SEA
        </text>
        <text x={455} y={227} textAnchor="middle" className="svg-label" style={T(phone)}>
          LAND
        </text>
      </svg>
      <div className="row" style={{ marginTop: 8 }}>
        <Seg<"day" | "night">
          label="Time"
          value={night ? "night" : "day"}
          onChange={(v) => setNight(v === "night")}
          options={[
            ["day", "Day"],
            ["night", "Night"],
          ]}
        />
      </div>
      <div className="diagram-info">
        <strong>{night ? "LAND BREEZE" : "SEA BREEZE"}</strong> - wind blows from HIGH pressure to LOW pressure. The monsoon is the same idea on a giant scale:
        in summer the Thar is the hot land.
      </div>
    </>
  );
}

const SCENES = { sun: Sun, sea: Sea, height: Height, mountains: Mountains, breeze: Breeze };

/** Five small experiments, one for each main factor of climate. */
export default function ClimateLab({ props }: DiagramProps) {
  const phone = usePhone();
  const [view, setView] = useState<View>((props?.view as View) ?? "sun");
  const Scene = SCENES[view];
  return (
    <DiagramFrame title="Climate lab" hint="Pick a factor, then play">
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg<View>
          label="Factor"
          value={view}
          onChange={setView}
          options={[
            ["sun", phone ? "Sun" : "Latitude"],
            ["sea", "Sea"],
            ["height", "Height"],
            ["mountains", phone ? "Hills" : "Mountains"],
            ["breeze", "Breeze"],
          ]}
        />
      </div>
      <Scene phone={phone} />
    </DiagramFrame>
  );
}

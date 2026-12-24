import { useState, type ReactNode } from "react";
import { RAJ_DISTRICTS, RAJ_FRAME } from "@/content/geo/maps.generated";
import { DiagramFrame, Seg, usePhone, type DiagramProps } from "./Frame";

type Story = "metals" | "stones" | "gypsum" | "fuel";
const TEXT: Record<Story, { label: string; color: string; where: string; districts: string[]; steps: [string, string][] }> = {
  metals: {
    label: "Metals",
    color: "#4a63b8",
    where: "ARAVALLI: copper, lead-zinc, iron",
    districts: ["Udaipur", "Rajsamand", "Bhilwara", "Ajmer", "Sirohi", "Pali", "Jhunjhunun", "Sikar", "Jaipur", "Alwar", "Dungarpur", "Banswara", "Dausa"],
    steps: [
      ["Old mountains have deep cracks.", "The rock below is very hot."],
      ["Hot water rises.", "It carries dissolved metal up through the crack."],
      ["The water cools.", "The metal cannot stay in it, so it settles in the crack as a VEIN."],
      ["Rain wears the mountain down.", "The vein comes close to the surface, and we can mine it."],
    ],
  },
  stones: {
    label: "Stones",
    color: "#5f9e62",
    where: "SOUTH-EAST: Kota stone, sandstone",
    districts: ["Kota", "Bundi", "Baran", "Jhalawar", "Sawai Madhopur", "Karauli", "Dhaulpur", "Chittaurgarh"],
    steps: [
      ["A shallow sea covers the south-east.", "This is the old Vindhyan sea."],
      ["Lime and sand settle on the floor.", "One thin layer over another."],
      ["The weight presses the layers.", "They turn into LIMESTONE and SANDSTONE."],
      ["The sea is gone.", "The rock splits into flat slabs along its layers: KOTA STONE."],
    ],
  },
  gypsum: {
    label: "Gypsum",
    color: "#c58fb8",
    where: "DESERT: gypsum, salt, potash",
    districts: ["Bikaner", "Nagaur", "Barmer", "Jaisalmer", "Hanumangarh", "Ganganagar"],
    steps: [
      ["A salty lake with no way out.", "Water comes in, but cannot flow away."],
      ["The sun dries it.", "Water goes up as vapour. Salts stay behind."],
      ["A white crust grows.", "GYPSUM settles out before common salt."],
      ["Sand covers the dry bed.", "Dig a little in Bikaner and you find gypsum."],
    ],
  },
  fuel: {
    label: "Fuel",
    color: "#d98a3a",
    where: "NORTH-WEST: oil, gas, lignite",
    districts: ["Barmer", "Jaisalmer", "Bikaner", "Nagaur", "Jalor"],
    steps: [
      ["Sea life on one side, forest on the other.", "Both die and sink into mud."],
      ["Mud and sand bury them.", "No air reaches them, so they do not rot away."],
      ["Deeper means hotter.", "Sea life becomes OIL and GAS. Forest becomes LIGNITE."],
      ["We drill for oil and dig for lignite.", "Barmer has both."],
    ],
  },
};

const SKY = <rect width={600} height={300} fill="var(--sea)" opacity={0.35} />;
const slow = { transition: "all .8s" };

function Metals({ s }: { s: number }) {
  const hill = s < 3 ? "M0,170 L90,120 L200,40 L310,110 L400,160 V300 H0Z" : "M0,190 Q100,160 200,158 T400,190 V300 H0Z";
  return (
    <>
      <path d={hill} fill="#8f8577" />
      <rect y={272} width={400} height={28} fill="#e0603a" />
      <clipPath id="ore-hill">
        <path d={hill} />
      </clipPath>
      <g clipPath="url(#ore-hill)" fill="none" strokeLinejoin="round">
        <path d="M200,274 L186,225 L212,180 L196,130 L204,84" stroke="#4d463d" strokeWidth={16} />
        {s >= 2 && <path d="M200,274 L186,225 L212,180 L196,130 L204,84" stroke="#e0b020" strokeWidth={12} />}
        {s === 1 && (
          <path d="M200,274 L186,225 L212,180 L196,130 L204,84" stroke="#ff9d5c" strokeWidth={9} strokeDasharray="12 9">
            <animate attributeName="stroke-dashoffset" from="42" to="0" dur="1s" repeatCount="indefinite" />
          </path>
        )}
      </g>
      {s === 3 && <path d="M226,150 l34,-44 M244,96 q22,2 30,22" fill="none" stroke="var(--ink)" strokeWidth={6} strokeLinecap="round" />}
    </>
  );
}
function Stones({ s }: { s: number }) {
  return (
    <>
      <rect y={230} width={400} height={70} fill="#8f8577" />
      {s < 3 && <rect y={90} width={400} height={140} fill="#3f97d6" opacity={0.75} />}
      {s === 1 && [40, 95, 150, 205, 260, 315, 365].map((x, i) => <circle key={x} cx={x} cy={115 + (i % 3) * 24} r={5} fill="#f3e3bd" />)}
      {s >= 1 &&
        ["#d9c08f", "#c98d6a", "#aeb6a0"]
          .slice(0, s === 1 ? 2 : 3)
          .map((c, i) => <rect key={c} y={206 - i * 24} width={400} height={24} fill={c} stroke="#6d675c" strokeWidth={s >= 2 ? 2 : 0} />)}
      {s === 3 && (
        <>
          <rect x={250} y={150} width={150} height={56} fill="var(--surface-2)" />
          <path d="M250,158 V206 H400" fill="none" stroke="#6d675c" strokeWidth={3} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={275 + (i % 2) * 5} y={194 - i * 11} width={95} height={9} fill="#aeb6a0" stroke="#6d675c" strokeWidth={1.5} />
          ))}
        </>
      )}
    </>
  );
}
function Gypsum({ s }: { s: number }) {
  const water = [0, 34, 66, 100][s]!;
  return (
    <>
      <circle cx={340} cy={52} r={26} fill="#f2b632" />
      <path d="M0,130 H60 Q200,300 340,130 H400 V300 H0Z" fill="#d9b679" />
      <clipPath id="ore-lake">
        <path d="M60,130 Q200,300 340,130Z" />
      </clipPath>
      <g clipPath="url(#ore-lake)">
        <rect x={0} width={400} height={120} style={{ y: 136 + water, ...slow }} fill="#3f97d6" />
        {s >= 2 && <path d="M60,130 Q200,300 340,130" fill="none" stroke="#fbfbf8" strokeWidth={s === 2 ? 22 : 36} />}
        {s === 3 && <path d="M60,130 H340 L322,152 Q200,262 78,152Z" fill="#e6c98d" />}
      </g>
      {(s === 1 || s === 2) &&
        [150, 200, 250].map((x) => (
          <path key={x} d={`M${x},122 q-9,-12 0,-24 t0,-24`} fill="none" stroke="var(--ink-3)" strokeWidth={4} strokeLinecap="round" />
        ))}
    </>
  );
}
function Fuel({ s }: { s: number }) {
  const deep = [150, 180, 215, 215][s]!;
  return (
    <>
      <rect y={150} width={400} height={150} fill="#a98556" />
      {s === 0 && <rect y={95} width={200} height={55} fill="#3f97d6" opacity={0.75} />}
      {s === 0 && [40, 95, 150].map((x) => <path key={x} d={`M${x},122 q14,-12 28,0 q-14,12 -28,0 l-9,-8 v16Z`} fill="#f3e3bd" />)}
      {s === 0 && [230, 285, 340].map((x) => <path key={x} d={`M${x + 16},150 v-36 m-18,8 l18,-48 18,48Z`} fill="#4f8f58" stroke="#6b4426" strokeWidth={4} />)}
      {s >= 1 && <rect y={150} width={400} height={deep - 150} fill="#d8bd8e" />}
      {s === 2 && <rect y={272} width={400} height={28} fill="#e0603a" opacity={0.75} />}
      <rect width={196} height={24} style={{ y: deep, ...slow }} fill={s >= 2 ? "#26282d" : "#7f9a5f"} />
      <rect x={204} width={196} height={24} style={{ y: deep, ...slow }} fill={s >= 2 ? "#6b4426" : "#5f7d3f"} />
      {s === 3 && (
        <>
          <path d="M80,150 L100,70 L120,150 M88,120 H112 M94,95 H106 M100,150 V226" fill="none" stroke="var(--ink)" strokeWidth={5} />
          <path d="M235,150 L275,215 H335 L375,150Z" fill="var(--surface-2)" stroke="#6b4426" strokeWidth={3} />
        </>
      )}
    </>
  );
}
const SCENE: Record<Story, (p: { s: number }) => ReactNode> = { metals: Metals, stones: Stones, gypsum: Gypsum, fuel: Fuel };

/** How each group of minerals was made, and the part of Rajasthan it left them in. */
export default function OreBirth(_: DiagramProps) {
  const phone = usePhone();
  const [story, setStory] = useState<Story>("metals");
  const [s, setS] = useState(0);
  const t = TEXT[story];
  const Scene = SCENE[story];
  return (
    <DiagramFrame
      title="How minerals are made"
      hint={phone ? undefined : "Idea picture, not to scale"}
      info={
        <span>
          <strong>
            {s + 1}. {t.steps[s]![0]}
          </strong>{" "}
          {t.steps[s]![1]}
          {s === 3 && <strong> {t.where}.</strong>}
        </span>
      }
    >
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg<Story>
          label="Story"
          value={story}
          onChange={(v) => {
            setStory(v);
            setS(0);
          }}
          options={(Object.keys(TEXT) as Story[]).map((k) => [k, TEXT[k].label])}
        />
      </div>
      <svg viewBox="0 0 600 300" role="img" aria-label={`${t.label}: ${t.steps[s]![0]}`} style={{ borderRadius: 10, background: "var(--surface-2)" }}>
        {SKY}
        <Scene s={s} />
        <rect x={400} width={200} height={300} fill="var(--surface)" />
        <g transform={`translate(408,${150 - (RAJ_FRAME.height * 0.31) / 2}) scale(.31)`}>
          {RAJ_DISTRICTS.map((d) => (
            <path key={d.name} d={d.d} fill={t.districts.includes(d.name) ? t.color : "var(--land)"} stroke="var(--surface)" strokeWidth={2} />
          ))}
        </g>
        <text x={500} y={40} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 25 : 17 }}>
          Found here
        </text>
      </svg>
      <div className="row" style={{ marginTop: 8, gap: 8 }}>
        <button type="button" className="btn small primary" disabled={s === 3} onClick={() => setS(s + 1)}>
          Next step
        </button>
        <button type="button" className="btn small" disabled={s === 0} onClick={() => setS(0)}>
          Start again
        </button>
        <span className="muted">{s + 1} / 4</span>
      </div>
    </DiagramFrame>
  );
}

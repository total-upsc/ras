import { useState, type ReactNode } from "react";
import { DiagramFrame, PhoneLabel, PickChips, usePhone, type DiagramProps } from "./Frame";

interface Spot {
  name: string;
  x: number;
  y: number;
  text: string;
  clue: string;
}
interface Scene {
  title: string;
  h: number;
  art: ReactNode;
  spots: Spot[];
}
const s = (name: string, x: number, y: number, clue: string, text: string): Spot => ({ name, x, y, clue, text });
const WATER = "#3f97d6";
const DEEP = "#2f7fb8";
const HILL = "var(--aravalli)";
const lake = (x: number, y: number, rx: number, ry: number) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={WATER} stroke={DEEP} strokeWidth={3} />;
/** a stream with moving water */
const flow = (d: string, w = 7) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={DEEP} strokeWidth={w} />
    <path d={d} stroke="#a9dbf8" strokeWidth={w * 0.45} strokeDasharray="9 13">
      <animate attributeName="stroke-dashoffset" from="44" to="0" dur="1.3s" repeatCount="indefinite" />
    </path>
  </g>
);
const hills = (x: number, y: number, n: number, w = 44) => (
  <path d={`M${x},${y} ${Array.from({ length: n }, () => `l${w / 2},-30 l${w / 2},30`).join(" ")}Z`} fill={HILL} stroke="var(--surface)" strokeWidth={2} />
);
const isle = (x: number, y: number, r: number) => <ellipse cx={x} cy={y} rx={r * 1.3} ry={r} fill="#6fa35a" stroke="var(--surface)" strokeWidth={1.5} />;
const house = (x: number, y: number) => (
  <path d={`M${x - 11},${y + 9} V${y - 3} L${x},${y - 13} L${x + 11},${y - 3} V${y + 9}Z`} fill="#f0e2c4" stroke="var(--surface)" strokeWidth={2} />
);

const SCENES: Record<string, Scene> = {
  udaipur: {
    title: "Udaipur: follow the water",
    h: 380,
    art: (
      <>
        <rect width={600} height={380} fill="var(--land)" />
        {hills(20, 60, 3)}
        {hills(14, 300, 2)}
        {flow("M14,350 Q60,330 104,296", 8)}
        {flow("M226,214 L262,190 L292,166 L304,128", 8)}
        {flow("M414,20 Q470,90 452,170 T508,254", 9)}
        {flow("M536,290 Q566,316 594,350", 9)}
        {lake(160, 252, 84, 56)}
        {lake(262, 192, 22, 14)}
        {lake(296, 160, 27, 16)}
        {lake(310, 92, 66, 44)}
        {lake(118, 118, 44, 24)}
        {lake(258, 312, 22, 13)}
        {lake(524, 272, 46, 28)}
        {house(134, 256)}
        {house(182, 236)}
        {isle(276, 84, 9)}
        {isle(338, 116, 8)}
        <path d="M333,115 a6,6 0 0 1 12,0Z" fill="#ffffff" stroke="var(--ink-3)" />
      </>
    ),
    spots: [
      s("Sisarma, Bujhda", 58, 330, "Two streams that fill the oldest lake", "Two small rivers bring the water from the hills."),
      s("Pichola", 160, 286, "A Banjara's lake, 1388", "Built in Rana Lakha's time, in memory of an ox."),
      s("Jag Mandir", 134, 248, "Island palace of Jagat Singh I", "Shah Jahan took shelter here."),
      s("Jag Niwas", 184, 230, "Lake Palace hotel, Jagat Singh II", "Natni ka Chabutra is also in this lake."),
      s("Rang Sagar", 262, 194, "Also Amarkund, by Amar Singh Badwa", "Filled from Pichola and Swaroop Sagar."),
      s("Swaroop Sagar", 298, 160, "The LINK between two big lakes", "Extra water of Pichola goes through it."),
      s("Fateh Sagar", 326, 62, "Devali Talab, Connaught Dam", "Jai Singh 1688; rebuilt by Fateh Singh 1888. The Madar dam helps in dry years."),
      s("Nehru Park", 276, 85, "Island garden", "An island of Fateh Sagar."),
      s("Solar observatory", 338, 116, "Watches the sun from an island", "On an island of Fateh Sagar."),
      s("Badi", 118, 118, "MAHSEER fish reserve", "Also Jana Sagar, by Raj Singh. Bahubali hill is near it."),
      s("Doodh Talai", 258, 312, "Small tank beside the oldest lake", "Do not mix with Doodh BAWDI in Sirohi."),
      s("Ayad river", 456, 130, "River of the old Ahar site", "It flows past the city to Udaisagar."),
      s("Udaisagar", 524, 272, "The river changes its NAME after it", "Built by Udai Singh, 1559-64."),
      s("Bedach", 572, 324, "New name of the Ayad", "Also Berach. It goes on to the Banas at Bigod."),
    ],
  },
  jaisamand: {
    title: "Jaisamand (Dhebar), Salumbar",
    h: 330,
    art: (
      <>
        <rect width={600} height={330} fill="var(--land)" />
        {hills(20, 250, 2)}
        {hills(330, 60, 5)}
        {flow("M20,30 Q90,60 150,110", 10)}
        {flow("M446,140 Q510,110 590,104", 6)}
        {flow("M440,196 Q510,230 590,250", 6)}
        <path d="M130,110 Q200,60 300,78 T450,110 Q490,160 440,214 Q380,262 280,252 T130,214 Q96,160 130,110Z" fill={WATER} stroke={DEEP} strokeWidth={3} />
        {isle(212, 148, 24)}
        {isle(388, 184, 7)}
        {isle(290, 118, 11)}
        {isle(320, 208, 11)}
        {isle(240, 212, 9)}
        {isle(392, 124, 10)}
        {isle(308, 160, 9)}
        <path d="M168,246 Q240,280 330,270" fill="none" stroke="#c9bda6" strokeWidth={13} strokeLinecap="round" />
        {house(196, 290)}
      </>
    ),
    spots: [
      s("Gomti river", 76, 58, "River stopped by Jai Singh", "Jai Singh dammed it in 1685-1691."),
      s("Baba ka Magra", 212, 148, "BIGGEST island", "Bhil and Mina people live on the islands."),
      s("Pyari", 388, 184, "SMALLEST island", "One of the seven islands."),
      s("7 islands", 308, 118, "Most in any lake of the state", "The largest artificial fresh lake of Rajasthan."),
      s("Dam at Dhebar", 322, 268, "Gives the lake its other name", "The wall stands in the gap called Dhebar naal."),
      s("Narmadeshwar temple", 196, 294, "Shiva temple on the wall", "It stands on the dam."),
      s("Shyampura canal", 520, 110, "NORTHERN canal here", "Irrigation canal, 1950."),
      s("Bhat canal", 520, 234, "SOUTHERN canal here", "Irrigation canal, 1950."),
    ],
  },
  rajsamand: {
    title: "Rajsamand: Nau Chowki Paal",
    h: 330,
    art: (
      <>
        <rect width={600} height={330} fill="var(--land)" />
        {hills(200, 46, 5)}
        {flow("M20,60 Q80,80 140,116", 9)}
        {flow("M300,30 V80", 8)}
        {flow("M580,60 Q520,80 462,116", 8)}
        <path d="M110,216 V150 Q150,80 300,76 T490,150 V216Z" fill={WATER} stroke={DEEP} strokeWidth={3} />
        {Array.from({ length: 4 }, (_v, i) => (
          <rect
            key={i}
            x={110 - i * 6}
            y={216 + i * 9}
            width={380 + i * 12}
            height={9}
            fill={i % 2 ? "#d9d0bd" : "#efe8d8"}
            stroke="var(--surface)"
            strokeWidth={0.8}
          />
        ))}
        {[170, 300, 430].map((x) => (
          <path
            key={x}
            d={`M${x - 24},216 V188 H${x - 28} L${x},172 L${x + 28},188 H${x + 24} V216 M${x - 9},216 V190 M${x + 9},216 V190`}
            fill="none"
            stroke="#f6f0e2"
            strokeWidth={5}
          />
        ))}
        {Array.from({ length: 13 }, (_v, i) => (
          <rect key={i} x={124 + i * 28} y={258} width={18} height={24} rx={2} fill="#4b4f58" stroke="#8d93a0" />
        ))}
        {house(60, 214)}
        {house(548, 214)}
      </>
    ),
    spots: [
      s("Gomti", 74, 76, "Same river as at Jaisamand", "One of the three rivers of this lake."),
      s("Tali", 300, 48, "Three rivers: the one with the shortest name", "One of the three rivers of this lake."),
      s("Kelwa", 526, 76, "Its name is also a marble town", "One of the three rivers of this lake."),
      s("Rajsamand", 300, 128, "FIRST famine-relief lake", "Raj Singh, 1662-76. Over 60,000 people got work."),
      s("Nau Chowki Paal", 300, 234, "Marble steps in sets of NINE", "Steps and pavilions, all planned in nines."),
      s("Raj Prashasti", 300, 270, "25 slabs in Sanskrit", "Written by Ranchhod Bhatt Tailang."),
      s("Ghevar Mata", 60, 214, "Temple of a goddess on the bank", "She is linked with the first stone of the dam."),
      s("Dwarkadhish", 548, 214, "Krishna temple at Kankroli", "A famous Vaishnav temple."),
    ],
  },
  nakki: {
    title: "Nakki: a cut through Mount Abu",
    h: 330,
    art: (
      <>
        <rect width={600} height={330} fill="var(--surface-2)" />
        <path d="M30,310 L150,140 L200,118 L236,140 H384 L424,96 L470,126 L580,310Z" fill={HILL} stroke="var(--surface)" strokeWidth={2} />
        <path d="M236,140 Q250,214 310,216 T384,140Z" fill={WATER} stroke={DEEP} strokeWidth={3} />
        <path d="M184,122 q-4,-26 16,-30 q22,-2 24,18 l-6,20Z" fill="#8a7a66" stroke="var(--surface)" strokeWidth={2} />
        <circle cx={204} cy={99} r={2.5} fill="var(--ink)" />
        <circle cx={520} cy={70} r={22} fill="#f2a03d" />
        <path d="M64,310 V140 M56,150 L64,138 L72,150 M56,300 L64,312 L72,300" fill="none" stroke="var(--ink-2)" strokeWidth={3} />
        <path d="M310,146 V210 M303,154 L310,144 L317,154 M303,202 L310,212 L317,202" fill="none" stroke="#ffffff" strokeWidth={3} />
      </>
    ),
    spots: [
      s("1200 m high", 64, 220, "Makes it the HIGHEST lake", "The only hill-station lake of the state. Also the coldest."),
      s("35 m deep", 330, 194, "Makes it the DEEPEST lake", "The book calls it a crater lake."),
      s("Toad Rock", 204, 100, "Looks like an animal about to jump", "Nun, Nandi and Horn rocks are near it."),
      s("Sunset Point", 440, 104, "People come here in the evening", "On the west side of Mount Abu."),
      s("Holy water", 262, 160, "GARASIA people put ashes here", "Story: the gods dug it with their NAILS, so it is NAKKI."),
    ],
  },
};
const pick = (spots: Spot[], not?: string) => {
  const pool = spots.filter((x) => x.name !== not);
  return pool[Math.floor(Math.random() * pool.length)]!;
};

/** A drawing of one lake: step through its parts, then find them from clues. */
export default function LakeView({ props }: DiagramProps) {
  const phone = usePhone();
  const scene = SCENES[(props?.lake as string) ?? "udaipur"] ?? SCENES.udaipur!;
  const { spots } = scene;
  const [i, setI] = useState(0);
  const [quiz, setQuiz] = useState(false);
  const [ask, setAsk] = useState(() => pick(spots));
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const cur = spots[i]!;
  const tap = (k: number) => {
    if (!quiz) return setI(k);
    if (got) return;
    const name = spots[k]!.name;
    setGot(name);
    setScore(([r, t]) => [r + Number(name === ask.name), t + 1]);
  };
  const lit = (x: Spot) => (quiz ? got !== null && (x === ask || x.name === got) : x === cur);
  return (
    <DiagramFrame
      title={scene.title}
      hint={phone ? undefined : "Not to scale"}
      controls={
        <button
          type="button"
          className="btn small"
          onClick={() => {
            setQuiz(!quiz);
            setAsk(pick(spots));
            setGot(null);
            setScore([0, 0]);
          }}
        >
          {quiz ? "Explore" : "Start quiz"}
        </button>
      }
      info={
        quiz ? (
          <div className="row">
            <strong>Tap: {ask.clue}</strong>
            {got && (
              <>
                <span className={`chip ${got === ask.name ? "good" : "bad"}`}>{got === ask.name ? "Right" : `No, it is ${ask.name}`}</span>
                <button
                  type="button"
                  className="btn small primary"
                  onClick={() => {
                    setAsk(pick(spots, ask.name));
                    setGot(null);
                  }}
                >
                  Next
                </button>
              </>
            )}
            <span className="spacer" />
            <span className="chip">
              {score[0]}/{score[1]}
            </span>
          </div>
        ) : (
          <span>
            <strong>{cur.name}</strong> - {cur.clue}. {cur.text}
          </span>
        )
      }
    >
      <svg viewBox={`0 0 600 ${scene.h}`} role="img" aria-label={scene.title} style={{ borderRadius: 10 }}>
        <g pointerEvents="none">{scene.art}</g>
        {spots.map((x, k) => {
          const on = lit(x);
          const bad = quiz && x.name === got && x !== ask;
          return (
            <g key={x.name} className="hot" onClick={() => tap(k)}>
              <circle cx={x.x} cy={x.y} r={phone ? 24 : 18} fill="transparent" />
              <circle
                cx={x.x}
                cy={x.y}
                r={on ? (phone ? 15 : 11) : phone ? 9 : 6}
                fill={bad ? "var(--bad)" : on ? "var(--accent)" : "#ffffff"}
                stroke="var(--surface)"
                strokeWidth={3}
              />
              {!phone && (!quiz || on) && (
                <text
                  x={Math.max(x.name.length * 3.7 + 4, Math.min(596 - x.name.length * 3.7, x.x))}
                  y={x.y - (on ? 16 : 11)}
                  textAnchor="middle"
                  className="svg-label"
                  style={{ fontSize: on ? 15 : 12.5, strokeWidth: 4 }}
                >
                  {x.name}
                </text>
              )}
            </g>
          );
        })}
        {phone &&
          spots
            .filter((x) => (quiz ? got !== null && x === ask : x === cur))
            .map((x) => <PhoneLabel key={x.name} x={x.x} y={x.y - 4} text={x.name} left={0} right={600} />)}
      </svg>
      {!quiz && (
        <div className="row" style={{ marginTop: 8 }}>
          <button type="button" className="btn small" disabled={i === 0} onClick={() => setI(i - 1)}>
            Back
          </button>
          <span className="faint">
            {i + 1} / {spots.length}
          </span>
          <span className="spacer" />
          <button type="button" className="btn small primary" onClick={() => setI((i + 1) % spots.length)}>
            {i === spots.length - 1 ? "Start again" : "Next"}
          </button>
        </div>
      )}
      {phone && !quiz && (
        <PickChips items={spots.map((x) => [x.name, x.name])} value={cur.name} onPick={(v) => v && setI(spots.findIndex((x) => x.name === v))} />
      )}
    </DiagramFrame>
  );
}

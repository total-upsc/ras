import { useState, type ReactNode } from "react";
import { DiagramFrame, PickChips, usePhone, type DiagramProps } from "./Frame";
import { shuffle } from "./SortGame";

const WATER = "#4aa3dd";
const STONE = "#b7a58a";
interface Store {
  name: string;
  /** the hollow that fills */
  hole: string;
  /** water surface when full, and the bottom */
  top: number;
  low: number;
  /** ground shape when it is not flat */
  ground?: string;
  art?: ReactNode;
  over?: ReactNode;
  text: string;
  /** never has the name in it */
  clue: string;
}
const FLAT = "M0,120 H600 V280 H0Z";
const arrow = (d: string) => (
  <path d={d} fill="none" stroke={WATER} strokeWidth={5} strokeLinecap="round" strokeDasharray="8 9">
    <animate attributeName="stroke-dashoffset" from="34" to="0" dur="1.1s" repeatCount="indefinite" />
  </path>
);
const plant = (x: number, y: number) => (
  <path key={x} d={`M${x},${y} v-30 m0,12 q-9,-2 -10,-13 m10,13 q9,-2 10,-13`} fill="none" stroke="#5cb85c" strokeWidth={4} strokeLinecap="round" />
);
const STORES: Store[] = [
  {
    name: "Nadi",
    hole: "M150,120 Q300,196 450,120Z",
    top: 126,
    low: 162,
    text: "A wide, SHALLOW village pond in west Rajasthan. The first one was made in 1520.",
    clue: "Wide and shallow village pond; first made in 1520",
  },
  {
    name: "Toba",
    hole: "M196,120 L236,232 H364 L404,120Z",
    top: 130,
    low: 236,
    text: "Like a nadi but DEEPER, so water stays longer. For drinking and a little farming.",
    clue: "Like a village pond, but DEEPER",
  },
  {
    name: "Baori",
    hole: "M130,120 H470 V144 H430 V168 H390 V192 H350 V216 H330 V252 H270 V216 H250 V192 H210 V168 H170 V144 H130Z",
    top: 172,
    low: 256,
    art: (
      <path
        d="M130,120 V144 H170 V168 H210 V192 H250 V216 H270 V252 H330 V216 H350 V192 H390 V168 H430 V144 H470 V120"
        fill="none"
        stroke={STONE}
        strokeWidth={8}
      />
    ),
    text: "A STEPWELL with fine stone work. You walk down as the water falls. BUNDI is the City of Baoris.",
    clue: "Stone steps go down to the water; Bundi is famous for it",
  },
  {
    name: "Jhalra",
    hole: "M200,120 H400 V214 H200Z",
    top: 132,
    low: 218,
    art: (
      <>
        <path d="M200,120 V214 H400 V120" fill="none" stroke={STONE} strokeWidth={10} />
        <ellipse cx={70} cy={126} rx={56} ry={9} fill={WATER} />
        {arrow("M124,134 Q160,150 194,158")}
      </>
    ),
    text: "A FOUR-SIDED tank that gets water from a lake or pond nearby. For bathing and rituals, NOT for drinking. Toorji ka Jhalra, Jodhpur.",
    clue: "Four-sided tank for bathing and rituals, not for drinking",
  },
  {
    name: "Khadin",
    ground: "M0,72 L430,172 V104 H468 L492,172 H600 V280 H0Z",
    hole: "M200,118.5 L430,172 V118Z",
    top: 119,
    low: 174,
    art: <path d="M430,172 V104 H468 L492,172Z" fill={STONE} />,
    over: <>{[300, 340, 380, 412].map((x) => plant(x, 72 + x * 0.2326))}</>,
    text: "A BANK stops rain water on low farm land. Later, crops grow on the wet bed. Made by PALIWAL BRAHMINS in Jaisalmer.",
    clue: "Crops grow on its wet bed; made by Paliwal Brahmins",
  },
  {
    name: "Beri",
    hole: "M282,120 H318 V246 H282Z",
    top: 176,
    low: 250,
    art: (
      <>
        <path d="M282,120 V246 H318 V120" fill="none" stroke={STONE} strokeWidth={7} />
        <path d="M60,120 Q130,164 200,120Z" fill={WATER} />
        {arrow("M150,146 Q210,190 274,212")}
      </>
    ),
    text: "Also KUI. A NARROW, deep pit near a pond. Water SEEPS into it through the sand. Jaisalmer and Bikaner.",
    clue: "Narrow deep pit; water seeps in through the sand",
  },
  {
    name: "Tanka",
    hole: "M236,120 H364 V222 H236Z",
    top: 138,
    low: 226,
    art: (
      <>
        <path d="M236,120 V222 H364 V120" fill="none" stroke={STONE} strokeWidth={9} />
        {arrow("M80,112 L228,126")}
        {arrow("M520,112 L372,126")}
      </>
    ),
    over: <path d="M222,122 Q300,46 378,122Z" fill={STONE} stroke="var(--surface)" strokeWidth={3} />,
    text: "Also KUND. A COVERED tank at home. It keeps rain water, PALAR PANI, clean for drinking.",
    clue: "COVERED tank that keeps palar pani clean",
  },
  {
    name: "Johad",
    ground: "M0,40 L90,48 L250,168 H400 L430,118 H462 L500,168 H600 V280 H0Z",
    hole: "M190,123 L250,168 H400 L427,123Z",
    top: 125,
    low: 172,
    art: (
      <>
        <path d="M400,168 L430,118 H462 L500,168Z" fill="#8a6a45" />
        {arrow("M40,34 L96,42 L180,106")}
        {arrow("M300,182 V250")}
        {arrow("M350,182 V250")}
      </>
    ),
    text: "A MUD BANK stops rain running down the slope, and the wells below fill up. SHEKHAWATI and ALWAR; brought back by RAJENDRA SINGH.",
    clue: "Mud bank at the foot of a slope; the Waterman of India brought it back",
  },
];
const deal = (not?: Store) => {
  const s = shuffle(STORES.filter((x) => x !== not))[0]!;
  return { s, picks: shuffle([s, ...shuffle(STORES.filter((x) => x !== s)).slice(0, 3)]) };
};

/** Eight old ways of keeping rain: bring the rain, then name them from the picture. */
export default function WaterStore(_: DiagramProps) {
  const phone = usePhone();
  const [i, setI] = useState(0);
  const [rain, setRain] = useState(false);
  const [quiz, setQuiz] = useState(false);
  const [q, setQ] = useState(() => deal());
  const [got, setGot] = useState<Store | null>(null);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const s = quiz ? q.s : STORES[i]!;
  const full = rain || quiz;
  const go = (n: number) => {
    setI(n);
    setRain(false);
  };
  return (
    <DiagramFrame
      title={quiz ? "What is this?" : s.name}
      hint={phone ? undefined : "Cut from the side"}
      controls={
        <button
          type="button"
          className="btn small"
          onClick={() => {
            setQuiz(!quiz);
            setQ(deal());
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
            <span>{got ? q.s.text : `${q.s.clue}.`}</span>
            {got && (
              <>
                <span className={`chip ${got === q.s ? "good" : "bad"}`}>{got === q.s ? "Right" : `No, ${q.s.name}`}</span>
                <button
                  type="button"
                  className="btn small primary"
                  onClick={() => {
                    setQ(deal(q.s));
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
            <strong>{s.name}</strong> - {s.text}
          </span>
        )
      }
    >
      <svg viewBox="0 0 600 280" role="img" aria-label={quiz ? "A water structure to name" : s.name} style={{ borderRadius: 10 }}>
        <rect width={600} height={280} fill="var(--surface-2)" />
        <path d={s.ground ?? FLAT} fill="var(--thar)" />
        <clipPath id={`store-${s.name}`}>
          <path d={s.hole} />
        </clipPath>
        {!s.ground && <path d={s.hole} fill="var(--surface)" />}
        <g clipPath={`url(#store-${s.name})`} key={s.name}>
          <rect width={600} height={280} fill={WATER} style={{ transform: `translateY(${full ? s.top : s.low}px)`, transition: "transform 1.4s" }} />
        </g>
        {s.art}
        {s.over}
        {rain && !quiz && (
          <g stroke={WATER} strokeWidth={4} strokeLinecap="round" strokeDasharray="8 14">
            {Array.from({ length: 12 }, (_x, k) => (
              <path key={k} d={`M${36 + k * 48},4 l-12,44`}>
                <animate attributeName="stroke-dashoffset" from="44" to="0" dur="0.9s" repeatCount="indefinite" />
              </path>
            ))}
          </g>
        )}
      </svg>
      {quiz ? (
        <div className="grid grid-2" style={{ gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 10 }}>
          {q.picks.map((x) => (
            <button
              key={x.name}
              type="button"
              className={`check-opt${got && x === q.s ? " right" : got === x ? " wrong" : ""}`}
              onClick={() => {
                if (got) return;
                setGot(x);
                setScore(([r, t]) => [r + Number(x === q.s), t + 1]);
              }}
            >
              {x.name}
            </button>
          ))}
        </div>
      ) : (
        <>
          <div className="row" style={{ marginTop: 8 }}>
            <button type="button" className="btn small" disabled={i === 0} onClick={() => go(i - 1)}>
              Back
            </button>
            <span className="faint">
              {i + 1} / {STORES.length}
            </span>
            <span className="spacer" />
            {rain ? (
              <button type="button" className="btn small primary" onClick={() => go((i + 1) % STORES.length)}>
                {i === STORES.length - 1 ? "Start again" : "Next"}
              </button>
            ) : (
              <button type="button" className="btn small primary" onClick={() => setRain(true)}>
                Bring the rain
              </button>
            )}
          </div>
          <PickChips items={STORES.map((x) => [x.name, x.name])} value={s.name} onPick={(v) => v && go(STORES.findIndex((x) => x.name === v))} />
        </>
      )}
    </DiagramFrame>
  );
}

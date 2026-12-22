import { useState } from "react";
import { DiagramFrame, Seg, type DiagramProps } from "./Frame";

type System = "koppen" | "thornthwaite";
interface Code {
  code: string;
  parts: [string, string][];
  plain: string;
  where: string;
}
const CODES: Record<System, Code[]> = {
  koppen: [
    {
      code: "BWhw",
      parts: [
        ["B", "DRY: evaporation is more than rainfall"],
        ["W", "DESERT (German: Wüste)"],
        ["h", "HOT: yearly average 18 °C or more"],
        ["w", "dry WINTER: rain comes in summer"],
      ],
      plain: "Hot dry desert",
      where: "Jaisalmer, Bikaner, Sri Ganganagar",
    },
    {
      code: "BShw",
      parts: [
        ["B", "DRY: evaporation is more than rainfall"],
        ["S", "STEPPE: short grass"],
        ["h", "HOT: yearly average 18 °C or more"],
        ["w", "dry WINTER: rain comes in summer"],
      ],
      plain: "Semi-arid steppe",
      where: "Luni basin, Nagaur, Shekhawati",
    },
    {
      code: "Cwg",
      parts: [
        ["C", "MILD winter: coldest month between 18 °C and -3 °C"],
        ["w", "dry WINTER: rain comes in summer"],
        ["g", "GANGES type: hottest month comes BEFORE the monsoon"],
      ],
      plain: "Mild and dry winter",
      where: "East of the Aravalli",
    },
    {
      code: "Aw",
      parts: [
        ["A", "TROPICAL: coldest month 18 °C or more"],
        ["w", "dry WINTER: rain comes in summer"],
      ],
      plain: "Tropical savanna",
      where: "Vagad + Hadoti",
    },
  ],
  thornthwaite: [
    {
      code: "EA'd",
      parts: [
        ["E", "ARID: very little useful rain"],
        ["A'", "very HOT"],
        ["d", "DRY in all seasons"],
      ],
      plain: "Hot desert, always dry",
      where: "Jaisalmer, Barmer",
    },
    {
      code: "DB'w",
      parts: [
        ["D", "SEMI-ARID"],
        ["B'", "WARM, not very hot: winters are cold"],
        ["w", "dry WINTER"],
      ],
      plain: "Semi-arid with cold winters",
      where: "Bikaner, Churu, Ganganagar",
    },
    {
      code: "DA'w",
      parts: [
        ["D", "SEMI-ARID"],
        ["A'", "very HOT"],
        ["w", "dry WINTER"],
      ],
      plain: "Semi-arid and hot",
      where: "Aravalli + eastern plain",
    },
    {
      code: "CA'w",
      parts: [
        ["C", "SUB-HUMID"],
        ["A'", "very HOT"],
        ["w", "dry WINTER"],
      ],
      plain: "Sub-humid and hot",
      where: "Vagad + Hadoti",
    },
  ],
};
const next = (list: Code[], not?: string) => {
  const pool = list.filter((c) => c.code !== not);
  return pool[Math.floor(Math.random() * pool.length)]!;
};

/** Climate codes taken apart letter by letter, and a "guess the code" game. */
export default function CodeDecoder({ props }: DiagramProps) {
  const [system, setSystem] = useState<System>((props?.system as System) ?? "koppen");
  const [game, setGame] = useState(false);
  const [code, setCode] = useState(0);
  const [part, setPart] = useState(0);
  const [ask, setAsk] = useState(() => next(CODES[(props?.system as System) ?? "koppen"]));
  const [got, setGot] = useState<string | null>(null);
  const list = CODES[system];
  const c = list[code]!;
  const reset = (s: System, g: boolean) => {
    setSystem(s);
    setGame(g);
    setCode(0);
    setPart(0);
    setGot(null);
    setAsk(next(CODES[s]));
  };
  return (
    <DiagramFrame
      title="Decode the code"
      controls={
        <Seg<"decode" | "guess">
          label="Mode"
          value={game ? "guess" : "decode"}
          onChange={(m) => reset(system, m === "guess")}
          options={[
            ["decode", "Decode"],
            ["guess", "Guess the code"],
          ]}
        />
      }
      info={
        game ? (
          got ? (
            <div className="row">
              <span className={`chip ${got === ask.code ? "good" : "bad"}`}>{got === ask.code ? "Right" : `No, it is ${ask.code}`}</span>
              <span>{ask.where}</span>
              <button
                type="button"
                className="btn small primary"
                onClick={() => {
                  setAsk(next(list, ask.code));
                  setGot(null);
                }}
              >
                Next
              </button>
            </div>
          ) : (
            <span className="muted">Read the clues and choose the code.</span>
          )
        ) : (
          <span>
            <strong>{c.code}</strong> = {c.plain}. {c.where}.
          </span>
        )
      }
    >
      <div className="row" style={{ marginBottom: 10 }}>
        <Seg<System>
          label="System"
          value={system}
          onChange={(s) => reset(s, game)}
          options={[
            ["koppen", "Köppen"],
            ["thornthwaite", "Thornthwaite"],
          ]}
        />
      </div>
      {game ? (
        <div className="stack" style={{ gap: 10 }}>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {ask.parts.map(([, m]) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <div className="grid grid-2">
            {list.map((x) => (
              <button
                key={x.code}
                type="button"
                className={`check-opt${got && x.code === ask.code ? " right" : got === x.code ? " wrong" : ""}`}
                onClick={() => !got && setGot(x.code)}
              >
                {x.code}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="stack" style={{ gap: 12 }}>
          <div className="row" style={{ gap: 6 }}>
            {list.map((x, i) => (
              <button
                key={x.code}
                type="button"
                className="chip"
                aria-pressed={i === code}
                onClick={() => {
                  setCode(i);
                  setPart(0);
                }}
              >
                {x.code}
              </button>
            ))}
          </div>
          <div className="row" style={{ justifyContent: "center", gap: 8 }}>
            {c.parts.map(([l], i) => (
              <button
                key={l + i}
                type="button"
                aria-pressed={i === part}
                onClick={() => setPart(i)}
                style={{
                  font: "inherit",
                  fontSize: 34,
                  fontWeight: 800,
                  minWidth: 62,
                  padding: "10px 12px",
                  borderRadius: 12,
                  cursor: "pointer",
                  border: `2px solid ${i === part ? "var(--accent)" : "var(--line)"}`,
                  background: i === part ? "var(--accent-soft)" : "var(--surface)",
                  color: "var(--ink)",
                }}
              >
                {l}
              </button>
            ))}
          </div>
          <div style={{ textAlign: "center", minHeight: 48 }}>
            <strong>{c.parts[part]![0]}</strong> = {c.parts[part]![1]}
          </div>
        </div>
      )}
    </DiagramFrame>
  );
}

import { useState } from "react";
import { DiagramFrame, Seg, usePhone, type DiagramProps } from "./Frame";

const DATA: [number, number, string][] = [
  [1911, 6.7, "Slow growth."],
  [1921, -6.29, "The ONLY fall: influenza, plague, famine, World War I."],
  [1931, 14.14, "People began to grow again."],
  [1941, 18.01, "Faster."],
  [1951, 15.2, "A little slower."],
  [1961, 26.2, "The population explosion begins."],
  [1971, 27.83, "Explosion goes on."],
  [1981, 32.97, "The FASTEST ten years."],
  [1991, 28.44, "The rate starts to come down."],
  [2001, 28.41, "The most PEOPLE were added, 1.25 crore. The rate was not the highest."],
  [2011, 21.31, "Clearly slower."],
];
const ASK: [string, number][] = [
  ["the ONLY fall in people", 1921],
  ["the FASTEST growth", 1981],
  ["the most PEOPLE added, 1.25 crore", 2001],
  ["growth of 21.31%", 2011],
  ["the start of the population explosion", 1961],
];
const span = (y: number) => `${y - 10}-${String(y).slice(2)}`;

/** Growth of people in each ten years: read the bars, then find them from a clue. */
export default function DecadeGrowth(_: DiagramProps) {
  const phone = usePhone();
  const [quiz, setQuiz] = useState(false);
  const [sel, setSel] = useState<number | null>(null);
  const [n, setN] = useState(0);
  const [clue, answer] = ASK[n]!;
  const row = DATA.find((d) => d[0] === sel);
  const right = sel === answer;
  const zero = 226;
  const k = 5.6;
  const size = phone ? 21 : 13;
  return (
    <DiagramFrame
      title="Growth in each ten years"
      controls={
        <Seg
          label="Mode"
          value={quiz ? "quiz" : "read"}
          onChange={(v) => {
            setQuiz(v === "quiz");
            setSel(null);
            setN(0);
          }}
          options={[
            ["read", "Read"],
            ["quiz", "Quiz"],
          ]}
        />
      }
      info={
        quiz ? (
          <div className="row">
            <strong>Tap the ten years with {clue}.</strong>
            {row && <span className={`chip ${right ? "good" : "bad"}`}>{right ? `Right, ${span(answer)}` : `No, that is ${span(row[0])}`}</span>}
            {right && (
              <button
                type="button"
                className="btn small primary"
                onClick={() => {
                  setN((n + 1) % ASK.length);
                  setSel(null);
                }}
              >
                Next
              </button>
            )}
          </div>
        ) : row ? (
          <span>
            <strong>
              {span(row[0])}: {row[1]}%
            </strong>{" "}
            {row[2]}
          </span>
        ) : (
          <span className="muted">Tap a bar. The year under it is the year of the count.</span>
        )
      }
    >
      <svg viewBox="0 0 600 310" role="img" aria-label="Growth of people of Rajasthan in each ten years">
        <line x1={0} x2={600} y1={zero} y2={zero} stroke="var(--ink-3)" />
        {DATA.map(([y, v], i) => {
          const x = 6 + i * 54;
          const h = Math.abs(v) * k;
          const on = sel === y;
          const show = on || (!quiz && !phone);
          return (
            <g key={y} className="hot" data-year={y} onClick={() => setSel(y)}>
              <rect x={x - 3} y={0} width={54} height={310} fill="transparent" />
              <rect
                x={x}
                y={v < 0 ? zero : zero - h}
                width={46}
                height={h}
                rx={4}
                fill={v < 0 ? "var(--bad)" : "var(--info)"}
                opacity={sel && !on ? 0.45 : 0.9}
              />
              {show && (
                <text
                  x={Math.max(34, Math.min(566, x + 23))}
                  y={v < 0 ? zero - 8 : zero - h - 8}
                  textAnchor="middle"
                  className="svg-label"
                  style={{ fontSize: size }}
                >
                  {v}
                </text>
              )}
              <text x={x + 23} y={296} textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 21 : 12 }}>
                {phone ? `'${String(y).slice(2)}` : y}
              </text>
            </g>
          );
        })}
      </svg>
    </DiagramFrame>
  );
}

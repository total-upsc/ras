import { useState } from "react";
import { DiagramFrame, type DiagramProps } from "./Frame";

const SIZES = ["Micro", "Small", "Medium", "Large"] as const;
type Size = (typeof SIZES)[number];
// crore rupees, from 1 April 2025: a unit must stay inside BOTH limits
const MONEY = [2.5, 25, 125];
const SALES = [10, 100, 500];
const step = (v: number, limits: number[]) => {
  const i = limits.findIndex((x) => v <= x);
  return i < 0 ? 3 : i;
};
const INVEST = [1, 2, 2.5, 5, 10, 20, 25, 40, 80, 125, 150, 200];
const TURN = [3, 8, 10, 20, 50, 90, 100, 150, 300, 500, 600, 900];
const any = (l: number[]) => l[Math.floor(Math.random() * l.length)]!;
const deal = (not?: Size) => {
  for (;;) {
    const invest = any(INVEST);
    const turn = any(TURN);
    const a = step(invest, MONEY);
    const b = step(turn, SALES);
    const size = SIZES[Math.max(a, b)]!;
    if (Math.abs(a - b) < 2 && size !== not) return { invest, turn, size };
  }
};

/** Read the two numbers of a unit and name its size. */
export default function SizeLab(_: DiagramProps) {
  const [unit, setUnit] = useState(() => deal());
  const [got, setGot] = useState<Size | null>(null);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const a = step(unit.invest, MONEY);
  const b = step(unit.turn, SALES);
  const why = a === b ? "Both numbers say so." : a > b ? "The INVESTMENT is over the smaller limit." : "The TURNOVER is over the smaller limit.";
  const box = { padding: "10px 12px", borderRadius: 10, background: "var(--surface-2)" };
  return (
    <DiagramFrame
      title="Name the size"
      controls={
        <span className="chip">
          {score[0]}/{score[1]}
        </span>
      }
      info={
        got ? (
          <div className="row">
            <span className={`chip ${got === unit.size ? "good" : "bad"}`}>{got === unit.size ? "Right" : `No, ${unit.size}`}</span>
            <span>{why}</span>
            <button
              type="button"
              className="btn small primary"
              onClick={() => {
                setUnit(deal(unit.size));
                setGot(null);
              }}
            >
              Next unit
            </button>
          </div>
        ) : (
          <span className="muted">Limits: investment 2.5, 25, 125. Turnover 10, 100, 500. A unit must stay inside both.</span>
        )
      }
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <div style={box}>
          <div className="muted">Investment</div>
          <strong style={{ fontSize: "1.15rem" }}>{unit.invest} crore</strong>
        </div>
        <div style={box}>
          <div className="muted">Turnover</div>
          <strong style={{ fontSize: "1.15rem" }}>{unit.turn} crore</strong>
        </div>
        {SIZES.map((s) => (
          <button
            key={s}
            type="button"
            className={`check-opt${got && s === unit.size ? " right" : got === s ? " wrong" : ""}`}
            onClick={() => {
              if (got) return;
              setGot(s);
              setScore(([r, t]) => [r + Number(s === unit.size), t + 1]);
            }}
          >
            {s}
          </button>
        ))}
      </div>
    </DiagramFrame>
  );
}

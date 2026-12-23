import { useState } from "react";
import { all, sum } from "@/content/figures";
import { DiagramFrame, type DiagramProps } from "./Frame";
import { Stepper } from "./PatternLab";

const CELL = 40;

/** Any grid: slide a square over it, or make a rectangle from two boxes. Props: mode "squares" | "rectangles". */
export default function GridLab({ props }: DiagramProps) {
  const squares = props?.mode !== "rectangles";
  const [cols, setCols] = useState(4);
  const [rows, setRows] = useState(squares ? 4 : 3);
  const [side, setSide] = useState(2);
  const [pos, setPos] = useState(0);
  const [from, setFrom] = useState<[number, number] | null>(null);
  const [to, setTo] = useState<[number, number] | null>(null);

  const reset = () => {
    setSide(1);
    setPos(0);
    setFrom(null);
    setTo(null);
  };
  const sizes = all(Math.min(cols, rows));
  const across = cols - side + 1;
  const down = rows - side + 1;
  const counts = sizes.map((s) => (cols - s + 1) * (rows - s + 1));
  const end = to ?? from;
  const box = squares
    ? { x: pos % across, y: Math.floor(pos / across), w: side, h: side }
    : from && end
      ? { x: Math.min(from[0], end[0]), y: Math.min(from[1], end[1]), w: Math.abs(from[0] - end[0]) + 1, h: Math.abs(from[1] - end[1]) + 1 }
      : null;

  const tap = (c: number, r: number) => {
    if (squares) return;
    if (!from || to) {
      setFrom([c, r]);
      setTo(null);
    } else setTo([c, r]);
  };
  const [sc, sr] = [sum(all(cols)), sum(all(rows))];

  return (
    <DiagramFrame
      title={squares ? "Squares in a grid" : "Rectangles in a grid"}
      info={
        squares ? (
          <span>
            <strong>
              Size {side} x {side}: {across} x {down} = {across * down}.
            </strong>{" "}
            All sizes: {counts.length > 1 ? `${counts.join(" + ")} = ` : ""}
            {sum(counts)}
          </span>
        ) : (
          <span>
            {box && (
              <>
                <strong>
                  {box.w} wide, {box.h} high{box.w === box.h ? " (a square is also a rectangle)" : ""}.
                </strong>{" "}
              </>
            )}
            Total: ({all(cols).join(" + ")}) x ({all(rows).join(" + ")}) = {sc} x {sr} = <strong>{sc * sr}</strong>
          </span>
        )
      }
    >
      <svg
        viewBox={`${(cols * CELL - 320) / 2} -10 320 ${rows * CELL + 20}`}
        role="img"
        aria-label={`Grid of ${cols} columns and ${rows} rows`}
        style={{ borderRadius: 10, background: "var(--surface-2)", maxHeight: 320 }}
      >
        {all(rows).map((r) =>
          all(cols).map((c) => (
            <rect
              key={`${c}-${r}`}
              x={(c - 1) * CELL}
              y={(r - 1) * CELL}
              width={CELL}
              height={CELL}
              fill="var(--surface)"
              stroke="var(--ink-2)"
              strokeWidth={1.6}
              style={{ cursor: squares ? undefined : "pointer" }}
              onClick={() => tap(c - 1, r - 1)}
            />
          )),
        )}
        {box && (
          <rect
            x={box.x * CELL}
            y={box.y * CELL}
            width={box.w * CELL}
            height={box.h * CELL}
            fill="var(--accent)"
            fillOpacity={0.55}
            stroke="var(--accent)"
            strokeWidth={3}
            pointerEvents="none"
            style={{ transition: "all .25s" }}
          />
        )}
      </svg>
      {squares && (
        <div className="row" style={{ marginTop: 10, gap: 6 }}>
          {sizes.map((s) => (
            <button key={s} type="button" className="chip" aria-pressed={side === s} onClick={() => (setSide(s), setPos(0))}>
              {s} x {s}
            </button>
          ))}
          <button type="button" className="btn small primary" disabled={across * down === 1} onClick={() => setPos((pos + 1) % (across * down))}>
            Slide it
          </button>
        </div>
      )}
      <div className="stack" style={{ gap: 6, marginTop: 10, maxWidth: 340 }}>
        <Stepper label="Columns" value={cols} min={1} max={7} onChange={(n) => (setCols(n), reset())} />
        <Stepper label="Rows" value={rows} min={1} max={5} onChange={(n) => (setRows(n), reset())} />
      </div>
    </DiagramFrame>
  );
}

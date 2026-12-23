import { useEffect, useState } from "react";
import { bySize, figure, isFigure, NAME, sumLine } from "@/content/figures";
import { DiagramFrame, Seg, type DiagramProps } from "./Frame";
import { FigureSvg } from "./FigureSvg";

const size = (n: number) => `${n} piece${n > 1 ? "s" : ""}`;

/** Count first, then see every shape, smallest first. Props: fig, title, open. */
export default function CountFigure({ props }: DiagramProps) {
  const id = isFigure(props?.fig) ? props.fig : "two11:tri";
  const f = figure(id);
  const total = f.shapes.length;
  const [one, many] = NAME[f.kind];
  const [open, setOpen] = useState(props?.open === true);
  const [guess, setGuess] = useState("");
  const [said, setSaid] = useState<number | null>(null);
  const [view, setView] = useState<"step" | "all">("step");
  const [at, setAt] = useState(0);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (!play) return;
    const t = setTimeout(() => (at + 1 < total ? setAt(at + 1) : setPlay(false)), 900);
    return () => clearTimeout(t);
  }, [play, at, total]);

  const groups = bySize(f);
  const now = f.shapes[at]!;
  const show = () => {
    setOpen(true);
    setAt(0);
  };
  const check = () => {
    const n = Number(guess);
    if (!guess.trim() || !Number.isFinite(n)) return;
    setSaid(n);
    if (n === total) show();
  };

  const info = open ? (
    view === "all" ? (
      <span>
        <strong>
          {total} {many}.
        </strong>{" "}
        By size: {sumLine(f)}
      </span>
    ) : (
      <span>
        {said === total && at === 0 ? <strong>Right! </strong> : null}
        <strong>
          {at + 1} of {total}
        </strong>{" "}
        · made of {size(now.pieces)}. By size: {sumLine(f)}
      </span>
    )
  ) : said === null ? (
    <span className="muted">Count on paper first. Then type your answer.</span>
  ) : said < total ? (
    <span>
      <strong>Too few.</strong> Did you count the ones made of {size(groups.at(-1)![0])}?
    </span>
  ) : (
    <span>
      <strong>Too many.</strong> One {one} was counted twice, or its line stops early.
    </span>
  );

  return (
    <DiagramFrame
      title={typeof props?.title === "string" ? props.title : `Count the ${many}`}
      controls={
        open && (
          <Seg
            label="View"
            value={view}
            options={[
              ["step", "One by one"],
              ["all", "All"],
            ]}
            onChange={(v) => {
              setView(v);
              setPlay(false);
            }}
          />
        )
      }
      info={info}
    >
      {open && view === "all" ? (
        <div className="fig-grid">
          {f.shapes.map((s, i) => (
            <button
              key={i}
              type="button"
              className="fig-cell"
              aria-label={`${one} ${i + 1}`}
              onClick={() => {
                setAt(i);
                setView("step");
              }}
            >
              <FigureSvg f={f} lit={[s.points]} label={`${one} ${i + 1} of ${total}`} small />
              <span className="faint">{i + 1}</span>
            </button>
          ))}
        </div>
      ) : (
        <FigureSvg f={f} lit={open ? [now.points] : []} label={`Figure to count ${many} in`} />
      )}
      {!open ? (
        <form
          className="row"
          style={{ marginTop: 10, gap: 8 }}
          onSubmit={(e) => {
            e.preventDefault();
            check();
          }}
        >
          <input
            type="text"
            style={{ width: 110 }}
            inputMode="numeric"
            placeholder="Your count"
            aria-label="Your count"
            value={guess}
            onChange={(e) => setGuess(e.target.value.replace(/\D/g, "").slice(0, 3))}
          />
          <button type="submit" className="btn small primary">
            Check
          </button>
          <button type="button" className="btn small" onClick={show}>
            Show me
          </button>
        </form>
      ) : (
        view === "step" && (
          <>
            <div className="row" style={{ marginTop: 10, gap: 8 }}>
              <button type="button" className="btn small" disabled={at === 0} onClick={() => (setPlay(false), setAt(at - 1))}>
                Back
              </button>
              <button type="button" className="btn small primary" disabled={at + 1 >= total} onClick={() => (setPlay(false), setAt(at + 1))}>
                Next
              </button>
              <button
                type="button"
                className="btn small"
                onClick={() => {
                  if (!play && at + 1 >= total) setAt(0);
                  setPlay(!play);
                }}
              >
                {play ? "Stop" : "Play"}
              </button>
            </div>
            <div className="row" style={{ marginTop: 8, gap: 6 }}>
              {groups.map(([p, n]) => (
                <button
                  key={p}
                  type="button"
                  className="chip"
                  aria-pressed={now.pieces === p}
                  onClick={() => {
                    setPlay(false);
                    setAt(f.shapes.findIndex((s) => s.pieces === p));
                  }}
                >
                  {size(p)}: {n}
                </button>
              ))}
            </div>
          </>
        )
      )}
    </DiagramFrame>
  );
}

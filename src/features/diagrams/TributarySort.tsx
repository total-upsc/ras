import { useState } from "react";
import { DiagramFrame, Seg, type DiagramProps } from "./Frame";

type SetId = "tribs" | "twins";
interface Card {
  name: string;
  to: string;
  note: string;
}
const c = (name: string, to: string, note: string): Card => ({ name, to, note });
const SETS: Record<SetId, { bins: string[]; cards: Card[] }> = {
  tribs: {
    bins: ["Luni", "Mahi", "Chambal", "Banas"],
    cards: [
      c("Sukadi", "Luni", "SUKI in the Luni trick."),
      c("Jojari", "Luni", "The only right-bank one."),
      c("Jawai", "Luni", "Jawai dam, Pali."),
      c("Sagi", "Luni", "The last one before Gujarat."),
      c("Mithadi", "Luni", "MILI in the Luni trick."),
      c("Guhiya", "Luni", "From the Aravalli, left bank."),
      c("Som", "Mahi", "Meets at Beneshwar."),
      c("Jakham", "Mahi", "Highest dam."),
      c("Anas", "Mahi", "ANA in the Mahi trick."),
      c("Erav", "Mahi", "E in the Mahi trick."),
      c("Chap", "Mahi", "CHAP in the Mahi trick."),
      c("Kalisindh", "Chambal", "Right bank, from MP."),
      c("Parvati", "Chambal", "Right bank, from MP."),
      c("Mej", "Chambal", "Left bank, Bundi."),
      c("Kunu", "Chambal", "Right bank."),
      c("Brahmani", "Chambal", "Left bank."),
      c("Berach", "Banas", "Meets at Bigod."),
      c("Kothari", "Banas", "Meja dam, Bagor."),
      c("Khari (Rajsamand)", "Banas", "Longest tributary."),
      c("Dai", "Banas", "Meets at Rajmahal."),
      c("Menali", "Banas", "Meets at Bigod."),
      c("Mashi", "Banas", "MAATI in the Banas trick."),
    ],
  },
  twins: {
    bins: ["Luni", "West Banas", "Mahi", "Banas", "Chambal", "Inland"],
    cards: [
      c("SAGI", "Luni", "SAGI → Luni, SABI → inland."),
      c("SABI", "Inland", "SABI → Gurgaon plain, SAGI → Luni."),
      c("SUKADI", "Luni", "SUKADI → Luni, SUKLI → West Banas."),
      c("SUKLI", "West Banas", "SUKLI → West Banas, SUKADI → Luni."),
      c("SIPU", "West Banas", "SIPU → West Banas, SEEP → Chambal."),
      c("SEEP", "Chambal", "SEEP → Chambal at Rameshwar Ghat, SIPU → West Banas."),
      c("MOREN", "Mahi", "MOREN → Mahi, MOREL → Banas."),
      c("MOREL", "Banas", "MOREL → Banas, MOREN → Mahi."),
      c("KALISIL", "Banas", "KALISIL (Karauli) → Banas, KALISINDH → Chambal."),
      c("KALISINDH", "Chambal", "KALISINDH (from MP) → Chambal, KALISIL → Banas."),
      c("BANDI of Pali", "Luni", "Bandi of Pali → Luni, Bandi of Ajmer → Banas."),
      c("BANDI of Ajmer", "Banas", "Bandi of Ajmer → Banas, Bandi of Pali → Luni."),
      c("RUPANGARH", "Inland", "RUPANGARH → Sambhar lake, RUPAREL → Bharatpur. Both inland."),
      c("RUPAREL", "Inland", "RUPAREL → Bharatpur, RUPANGARH → Sambhar lake. Both inland."),
      c("KHARI of Sirohi", "Luni", "Khari of Sirohi → Luni; of Nagaur → Sambhar; of Rajsamand → Banas."),
      c("KHARI of Nagaur", "Inland", "Khari of Nagaur → Sambhar; of Sirohi → Luni; of Rajsamand → Banas."),
    ],
  },
};
const shuffle = <T,>(a: T[]) =>
  a
    .map((x) => [Math.random(), x] as const)
    .sort((p, q) => p[0] - q[0])
    .map(([, x]) => x);

/** One river name at a time: send it to the right main river. Wrong ones come back. */
export default function TributarySort({ props }: DiagramProps) {
  const [set, setSet] = useState<SetId>((props?.set as SetId) ?? "tribs");
  const [deck, setDeck] = useState(() => shuffle(SETS[(props?.set as SetId) ?? "tribs"].cards));
  const [got, setGot] = useState<string | null>(null);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const card = deck[0];
  const start = (s: SetId) => {
    setSet(s);
    setDeck(shuffle(SETS[s].cards));
    setGot(null);
    setScore([0, 0]);
  };
  const right = card && got === card.to;
  return (
    <DiagramFrame
      title="Where does it go?"
      controls={
        <Seg<SetId>
          label="Set"
          value={set}
          onChange={start}
          options={[
            ["tribs", "Tributaries"],
            ["twins", "Twin names"],
          ]}
        />
      }
      info={
        !card ? (
          <div className="row">
            <strong>
              All sorted. {score[0]} right in {score[1]} tries.
            </strong>
            <button type="button" className="btn small primary" onClick={() => start(set)}>
              Play again
            </button>
          </div>
        ) : got ? (
          <div className="row">
            <span className={`chip ${right ? "good" : "bad"}`}>{right ? "Right" : `No, ${card.to}`}</span>
            <span>{card.note}</span>
            <button
              type="button"
              className="btn small primary"
              onClick={() => {
                setDeck(right ? deck.slice(1) : [...deck.slice(1), card]);
                setGot(null);
              }}
            >
              Next
            </button>
          </div>
        ) : (
          <span className="muted">{deck.length} left. A wrong one comes back later.</span>
        )
      }
    >
      {card && (
        <div className="stack" style={{ gap: 14 }}>
          <div style={{ textAlign: "center", fontSize: 28, fontWeight: 800, padding: "18px 8px", borderRadius: 12, background: "var(--surface-2)" }}>
            {card.name}
          </div>
          <div className="grid grid-2" style={{ gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {SETS[set].bins.map((b) => (
              <button
                key={b}
                type="button"
                className={`check-opt${got && b === card.to ? " right" : got === b ? " wrong" : ""}`}
                onClick={() => {
                  if (got) return;
                  setGot(b);
                  setScore(([r, t]) => [r + Number(b === card.to), t + 1]);
                }}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      )}
    </DiagramFrame>
  );
}

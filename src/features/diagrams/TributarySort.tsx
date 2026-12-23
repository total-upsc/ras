import type { DiagramProps } from "./Frame";
import SortGame, { card as c, type SortSet } from "./SortGame";

const SETS: Record<string, SortSet> = {
  tribs: {
    label: "Tributaries",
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
    label: "Twin names",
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

/** Send each river to the main river it joins. */
export default function TributarySort({ props }: DiagramProps) {
  return <SortGame title="Where does it go?" sets={SETS} first={(props?.set as string) ?? "tribs"} />;
}

import type { DiagramProps } from "./Frame";
import SortGame, { card as c, type SortSet } from "./SortGame";

const SETS: Record<string, SortSet> = {
  types: {
    label: "Types",
    bins: ["Ferrous metal", "Other metal", "Non-metal", "Energy"],
    cards: [
      c("Iron", "Ferrous metal", "The head of the family."),
      c("Manganese", "Ferrous metal", "M of K-2L-M-N-T."),
      c("Tungsten", "Ferrous metal", "T of K-2L-M-N-T."),
      c("Cobalt", "Ferrous metal", "K of K-2L-M-N-T."),
      c("Zinc", "Other metal", "It saves iron from rust, but is non-ferrous."),
      c("Copper", "Other metal", "Khetri."),
      c("Gold", "Other metal", "Banswara."),
      c("Gypsum", "Non-metal", "Bikaner."),
      c("Mica", "Non-metal", "Bhilwara."),
      c("Asbestos", "Non-metal", "Kherwara."),
      c("Lignite", "Energy", "Brown coal."),
      c("Uranium", "Energy", "A metal, but used for power."),
    ],
  },
  metals: {
    label: "Metals",
    bins: ["Copper", "Iron", "Lead-zinc", "Tungsten", "Manganese", "Gold"],
    cards: [
      c("Kolihan", "Copper", "Jhunjhunu, next to Khetri."),
      c("Kho-Dariba", "Copper", "Alwar."),
      c("Bidasar", "Copper", "Churu."),
      c("Banno ki Dhani", "Copper", "Sikar."),
      c("Morija-Banola", "Iron", "Jaipur."),
      c("Neemla-Raisela", "Iron", "Dausa."),
      c("Dabla", "Iron", "Sikar."),
      c("Nathra ki Pal", "Iron", "Udaipur."),
      c("Rampura-Agucha", "Lead-zinc", "Bhilwara, the largest."),
      c("Rajpura-Dariba", "Lead-zinc", "Rajsamand."),
      c("Zawar", "Lead-zinc", "Udaipur, the oldest."),
      c("Degana", "Tungsten", "Nagaur."),
      c("Balda", "Tungsten", "Sirohi."),
      c("Talwara", "Manganese", "Banswara. The odd one of RAS 2013."),
      c("Kalakhunta", "Manganese", "Banswara. RAS 2023."),
      c("Anandpura-Bhukia", "Gold", "Banswara."),
    ],
  },
  industry: {
    label: "Industry",
    bins: ["Gypsum", "Rock phosphate", "Limestone", "Asbestos", "Pyrite", "Garnet", "Emerald", "Fluorite"],
    cards: [
      c("Jamsar", "Gypsum", "Bikaner."),
      c("Goth Manglod", "Gypsum", "Nagaur. RAS 2013."),
      c("Jhamar Kotra", "Rock phosphate", "Udaipur."),
      c("Birmaniya", "Rock phosphate", "Jaisalmer."),
      c("Sallopat", "Rock phosphate", "Banswara."),
      c("Sanu", "Limestone", "Steel grade, Jaisalmer."),
      c("Nimbahera", "Limestone", "Cement grade, Chittorgarh."),
      c("Kherwara", "Asbestos", "Udaipur. RAS 2021."),
      c("Arjunpura, Piparda", "Asbestos", "RAS 2024."),
      c("Saladipura", "Pyrite", "Sikar."),
      c("Rajmahal", "Garnet", "Tonk."),
      c("Janakpura, Sarwar", "Garnet", "Ajmer. RAS 2016."),
      c("Kalaguman", "Emerald", "Rajsamand."),
      c("Mando ki Pal", "Fluorite", "Dungarpur, not feldspar."),
    ],
  },
  energy: {
    label: "Energy",
    bins: ["Oil", "Gas", "Lignite", "Uranium"],
    cards: [
      c("Mangala", "Oil", "Barmer, 2009."),
      c("Bhagyam", "Oil", "Barmer."),
      c("Poonam", "Oil", "Bikaner-Nagaur basin."),
      c("Raageshwari", "Gas", "Guda Malani, Barmer."),
      c("Manihari Tibba", "Gas", "First site by the book."),
      c("Dandewala", "Gas", "Jaisalmer."),
      c("Kapurdi, Jalipa", "Lignite", "Barmer."),
      c("Palana", "Lignite", "Bikaner, not gypsum."),
      c("Matasukh, Kasnau", "Lignite", "Nagaur."),
      c("Rohil", "Uranium", "Sikar."),
      c("Umra", "Uranium", "Udaipur."),
    ],
  },
  mix: {
    label: "Mix-ups",
    bins: ["Copper", "Lead-zinc", "Manganese", "Lignite", "Gypsum", "Gold", "Fluorite", "Garnet"],
    cards: [
      c("Kho-Dariba", "Copper", "Alwar."),
      c("Pur-Dariba", "Copper", "Bhilwara."),
      c("Rajpura-Dariba", "Lead-zinc", "Rajsamand."),
      c("Agucha", "Lead-zinc", "Not a lignite place."),
      c("Talwara", "Manganese", "Not iron, not zinc."),
      c("Palana", "Lignite", "Not gypsum."),
      c("Goth Manglod", "Gypsum", "Nagaur."),
      c("Jagpura", "Gold", "Not a lignite place."),
      c("Mando ki Pal", "Fluorite", "Not feldspar."),
      c("Sarwar", "Garnet", "Not emerald."),
    ],
  },
};
const PAIR: Record<string, string[]> = {
  types: ["types"],
  metals: ["metals", "mix"],
  industry: ["industry", "mix"],
  energy: ["energy", "mix"],
  mix: ["mix", "metals", "industry", "energy"],
};

/** Mines and minerals, one card at a time. */
export default function MineralSort({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "metals";
  return <SortGame title="Sort the mines" sets={Object.fromEntries(PAIR[first]!.map((k) => [k, SETS[k]!]))} first={first} />;
}

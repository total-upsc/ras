import type { DiagramProps } from "./Frame";
import SortGame, { card as c, type SortSet } from "./SortGame";

const EIGHT = ["Sandy", "Brown-sandy", "Saline", "Alluvial", "Black", "Red-loamy", "Red-black", "Red-yellow"];
const SETS: Record<string, SortSet> = {
  names: {
    label: "Names",
    bins: EIGHT,
    cards: [
      c("Thirsty soil", "Sandy", "Water drains fast through big grains."),
      c("Rich in calcium", "Sandy", "SC: Sandy, Calcium."),
      c("Rich in phosphate", "Brown-sandy", "BP: Brown-sandy, Phosphate."),
      c("Luni basin", "Brown-sandy", "Pali, Nagaur, Jalore."),
      c("Reh", "Saline", "Also Kallar, Usar and Khar."),
      c("Least productive", "Saline", "Too much NaCl."),
      c("Domat", "Alluvial", "Also kachhari and deltaic."),
      c("Khadar, Bangar", "Alluvial", "Khadar new, Bangar old."),
      c("Rich in potash", "Alluvial", "Rivers bring it."),
      c("Regur", "Black", "Also self-ploughing soil."),
      c("From basalt", "Black", "Lava of the Deccan."),
      c("Vagad soil", "Red-loamy", "Banswara, Dungarpur, Pratapgarh."),
      c("Mixed: Bhilwara, Chittorgarh", "Red-black", "Red and black meet here."),
      c("Mewar + Banas basin", "Red-yellow", "Rajsamand, Udaipur, Ajmer side."),
    ],
  },
  crops: {
    label: "Crops",
    bins: EIGHT,
    cards: [
      c("Bajra", "Sandy", "It needs little water."),
      c("Groundnut", "Sandy", "Loose sand lets the pods grow."),
      c("Cumin", "Brown-sandy", "Jalore and Pali side."),
      c("Isabgol", "Brown-sandy", "Jalore side."),
      c("Pomegranate", "Saline", "It can bear some salt."),
      c("Wheat", "Alluvial", "The eastern plain."),
      c("Barley", "Alluvial", "The eastern plain."),
      c("Soybean", "Black", "Hadoti."),
      c("Cotton soil", "Black", "Black soil is called cotton soil."),
      c("Maize of Vagad", "Red-loamy", "Banswara and Dungarpur."),
      c("Opium", "Red-black", "Chittorgarh and Bhilwara."),
      c("Jowar of Mewar", "Red-yellow", "With mustard and maize."),
    ],
  },
  types: {
    label: "14 types",
    bins: ["Sri Ganganagar", "Bikaner", "Udaipur, Kota", "Ajmer, Bhilwara", "Luni basin", "Banas basin", "Mahi basin", "Hadoti"],
    cards: [
      c("Sierozem", "Sri Ganganagar", "Grey desert soil."),
      c("Riverine", "Sri Ganganagar", "In the Ghaggar bed."),
      c("Gypsiferous", "Bikaner", "Soil with gypsum."),
      c("Hilly", "Udaipur, Kota", "The hill districts."),
      c("New brown", "Ajmer, Bhilwara", "Only these two."),
      c("Grey-brown alluvial", "Luni basin", "Pali, Jodhpur, Nagaur, Jalore, Sirohi."),
      c("Yellow-brown", "Banas basin", "Rajsamand to Sawai Madhopur."),
      c("Red loamy", "Mahi basin", "Banswara, Dungarpur, Pratapgarh."),
      c("Black, medium deep", "Hadoti", "Kota, Bundi, Baran, Jhalawar."),
    ],
  },
};

/** Soil names, crops and the 14 types, one card at a time. */
export default function SoilSort({ props }: DiagramProps) {
  return <SortGame title="Sort the soils" sets={SETS} first={(props?.set as string) ?? "names"} />;
}

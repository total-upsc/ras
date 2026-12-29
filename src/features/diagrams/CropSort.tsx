import type { DiagramProps } from "./Frame";
import SortGame, { card as c, type SortSet } from "./SortGame";

const K = "Sown with the rain.";
const R = "Sown at the start of winter.";
const Z = "Summer, March to June.";
const SETS: Record<string, SortSet> = {
  season: {
    label: "Season",
    bins: ["Kharif", "Rabi", "Zaid"],
    cards: [
      ...["Bajra", "Moth", "Guar", "Cotton", "Soybean", "Rice"].map((x) => c(x, "Kharif", K)),
      ...["Wheat", "Mustard", "Gram", "Cumin", "Barley"].map((x) => c(x, "Rabi", R)),
      ...["Watermelon", "Cucumber", "Muskmelon"].map((x) => c(x, "Zaid", Z)),
    ],
  },
  family: {
    label: "Family",
    bins: ["Millet", "Pulse", "Oilseed", "Seed spice", "Cereal, not millet"],
    cards: [
      c("Bajra", "Millet", "Rajasthan is first."),
      c("Ragi", "Millet", "RAS 2023 list."),
      c("Kodo", "Millet", "RAS 2023 list."),
      c("Kangani", "Millet", "RAS 2023 list."),
      c("Maize", "Cereal, not millet", "The RAS 2023 trap."),
      c("Barley", "Cereal, not millet", "A rabi grain."),
      c("Moong", "Pulse", "The other RAS 2023 trap."),
      c("Moth", "Pulse", "Loves the dry west."),
      c("Castor", "Oilseed", "Kharif oilseed."),
      c("Taramira", "Oilseed", "Rabi oilseed."),
      c("Fenugreek", "Seed spice", "Methi."),
      c("Fennel", "Seed spice", "Saunf."),
    ],
  },
  variety: {
    label: "Seed names",
    bins: ["Maize", "Bajra", "Rice", "Wheat", "Barley"],
    cards: [
      c("Mahi Kanchan", "Maize", "Kanchan = gold, like corn. RAS 2023."),
      c("Mahi Dhawal", "Maize", "Mahi group."),
      c("Megha", "Maize", "Short name, maize."),
      c("RCB 911", "Bajra", "B = bajra. RAS 2023."),
      c("RHB 30", "Bajra", "B = bajra."),
      c("Mahi Sugandha", "Rice", "Sugandha = good smell."),
      c("Raj 3077", "Wheat", "Raj + 4 numbers = wheat."),
      c("Raj 4037", "Wheat", "Raj + 4 numbers = wheat."),
      c("Kharchia 65", "Wheat", "Grows in salty soil."),
      c("Sonalika", "Wheat", "An old Green Revolution wheat."),
      c("Jyoti", "Barley", "Jyoti and Kiran: light words, barley."),
      c("Kiran", "Barley", "Jyoti and Kiran: light words, barley."),
    ],
  },
};
const PAIR: Record<string, string[]> = { season: ["season", "family"], family: ["family", "season"], variety: ["variety", "family"] };

/** Crops by season, family and seed name. */
export default function CropSort({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "season";
  return <SortGame title="Sort the crops" sets={Object.fromEntries(PAIR[first]!.map((k) => [k, SETS[k]!]))} first={first} />;
}

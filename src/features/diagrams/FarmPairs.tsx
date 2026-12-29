import type { DiagramProps } from "./Frame";
import PairMatch, { type PairSet } from "./PairMatch";

const SETS: Record<string, PairSet> = {
  words: {
    label: "-culture",
    pairs: [
      ["Sericulture", "Silk worms"],
      ["Pisciculture", "Fish"],
      ["Apiculture", "Honey bees"],
      ["Viticulture", "Grapes"],
      ["Oliviculture", "Olives"],
      ["Vermiculture", "Earthworms"],
      ["Pomoculture", "Fruit"],
      ["Floriculture", "Flowers"],
      ["Olericulture", "Vegetables"],
      ["Silviculture", "Forest trees"],
    ],
  },
  revolutions: {
    label: "Colours",
    pairs: [
      ["Green", "Food grain"],
      ["White", "Milk"],
      ["Yellow", "Oilseeds"],
      ["Blue", "Fish"],
      ["Golden", "Garden crops"],
      ["Silver", "Eggs"],
      ["Pink", "Prawn"],
      ["Red", "Tomato, meat"],
      ["Round", "Potato"],
      ["Grey", "Fertiliser"],
      ["Brown", "Leather"],
      ["Black", "Petroleum"],
    ],
  },
  diseases: {
    label: "Diseases",
    pairs: [
      ["Sarra", "Camel"],
      ["Ranikhet", "Poultry"],
      ["Blue tongue", "Sheep"],
      ["Swine flu", "Pig"],
      ["Lumpy skin", "Cow"],
      ["Rabies", "Dog"],
    ],
  },
  schemes: {
    label: "Schemes",
    pairs: [
      ["Avika Kavach", "Sheep, goat insurance"],
      ["Sambal", "Extra money for milk"],
      ["Mangla Bima", "21 lakh animals"],
      ["Nandi Gaushala", "90:10 sharing"],
      ["Gopal", "Better breeds, 1990"],
      ["Krishak Kalyan Kosh", "Fair crop price"],
    ],
  },
};
const PAIR: Record<string, string[]> = { words: ["words", "revolutions"], revolutions: ["revolutions", "words"], diseases: ["diseases", "schemes"] };

/** Farm words, colour revolutions, animal diseases and schemes. */
export default function FarmPairs({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "words";
  return <PairMatch title="Match the pairs" sets={Object.fromEntries(PAIR[first]!.map((k) => [k, SETS[k]!]))} first={first} />;
}

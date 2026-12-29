import type { DiagramProps } from "./Frame";
import SortGame, { card as c, type SortSet } from "./SortGame";

const SETS: Record<string, SortSet> = {
  base: {
    label: "Raw material",
    bins: ["Mineral", "Farm", "Free to move"],
    cards: [
      c("Cement", "Mineral", "Limestone. RAS 2018."),
      c("Zinc", "Mineral", "Ore. RAS 2018."),
      c("Marble", "Mineral", "Stone. RAS 2018."),
      c("Glass", "Mineral", "Sand."),
      c("Salt", "Mineral", "Lake water."),
      c("Cotton cloth", "Farm", "Cotton."),
      c("Sugar", "Farm", "Cane and beet."),
      c("Edible oil", "Farm", "Mustard."),
      c("Wool carpet", "Farm", "Sheep."),
      c("Electronics", "Free to move", "The RAS 2018 trap."),
      c("Software", "Free to move", "Needs skill, not stone."),
    ],
  },
  town: {
    label: "Town",
    bins: ["Metal", "Cement", "Cloth", "Sugar", "Chemical, salt"],
    cards: [
      c("Debari", "Metal", "Zinc."),
      c("Chanderiya", "Metal", "Lead and zinc."),
      c("Khetri", "Metal", "Copper."),
      c("Lakheri", "Cement", "First."),
      c("Gotan", "Cement", "White."),
      c("Nimbahera", "Cement", "Chittorgarh."),
      c("Bhilwara", "Cloth", "Manchester of Rajasthan."),
      c("Beawar mill", "Cloth", "First cotton mill."),
      c("Bhopalsagar", "Sugar", "First."),
      c("Keshoraipatan", "Sugar", "Cooperative."),
      c("Gadepan", "Chemical, salt", "Fertiliser."),
      c("Didwana", "Chemical, salt", "Sodium sulphate."),
      c("Sambhar", "Chemical, salt", "Salt."),
    ],
  },
  body: {
    label: "Body",
    bins: ["RIICO", "RFC", "RAJSICO", "RUDA"],
    cards: [
      c("Industrial areas", "RIICO", "Land."),
      c("Plots for factories", "RIICO", "Land."),
      c("Japanese zone", "RIICO", "Neemrana."),
      c("Loans for small units", "RFC", "Finance."),
      c("Began in 1955", "RFC", "Oldest of the four."),
      c("Dry ports", "RAJSICO", "Jaipur, Jodhpur, Bhilwara."),
      c("Air cargo at Jaipur", "RAJSICO", "For exporters."),
      c("Sale of handicrafts", "RAJSICO", "Small industry."),
      c("Village leather work", "RUDA", "Outside farms."),
      c("Began in 1995", "RUDA", "Newest of the four."),
    ],
  },
  craft: {
    label: "Craft",
    bins: ["Jaipur", "Udaipur side", "Bikaner", "Pratapgarh", "Kota"],
    cards: [
      c("Blue pottery", "Jaipur", "GI tag."),
      c("Sanganeri print", "Jaipur", "GI tag."),
      c("Bagru print", "Jaipur", "GI tag."),
      c("Koftgari", "Udaipur side", "Gold wire on steel."),
      c("Molela clay", "Udaipur side", "Rajsamand."),
      c("Pichwai", "Udaipur side", "Nathdwara."),
      c("Usta", "Bikaner", "Gold on camel skin."),
      c("Bhujia", "Bikaner", "Food with a GI tag."),
      c("Thewa", "Pratapgarh", "Gold on glass."),
      c("Doria sari", "Kota", "Light cloth."),
    ],
  },
};
const PAIR: Record<string, string[]> = { base: ["base", "town"], town: ["town", "base"], body: ["body"], craft: ["craft"] };

/** Industries by raw material and town, helping bodies, and craft towns. */
export default function FactorySort({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "base";
  return <SortGame title="Sort the cards" sets={Object.fromEntries(PAIR[first]!.map((k) => [k, SETS[k]!]))} first={first} />;
}

import type { DiagramProps } from "./Frame";
import SortGame, { card as c, type SortSet } from "./SortGame";

const SETS: Record<string, SortSet> = {
  division: {
    label: "4 divisions",
    bins: ["Desert", "Aravalli", "Eastern plain", "Hadoti"],
    cards: [
      c("61.11% of the land", "Desert", "About two-thirds."),
      c("Sandy soil", "Desert", "Wind-made."),
      c("Slope north-east to south-west", "Desert", "So the Luni runs that way."),
      c("9% of the land", "Aravalli", "Only 10% of the people."),
      c("Forest soil", "Aravalli", "Mountain soil."),
      c("Divides the rivers", "Aravalli", "West to the Arabian Sea, east to the Bay of Bengal."),
      c("23% of the land", "Eastern plain", "But 39% of the people."),
      c("Alluvial soil", "Eastern plain", "Brought by rivers."),
      c("6.89% of the land", "Hadoti", "The smallest."),
      c("Black soil", "Hadoti", "From old lava."),
      c("The wettest", "Hadoti", "80-100 cm and more."),
    ],
  },
  dry: {
    label: "Dry or half-dry",
    bins: ["Arid", "Semi-arid"],
    cards: [
      c("0-25 cm of rain", "Arid", "The real desert."),
      c("25-50 cm of rain", "Semi-arid", "Up to the Aravalli."),
      c("Marusthali", "Arid", "The sand desert."),
      c("Bangar", "Semi-arid", "Between the 25 cm line and the Aravalli."),
      c("About 1 lakh sq km", "Arid", "The bigger one."),
      c("About 75,000 sq km", "Semi-arid", "The smaller one."),
      c("58.5% under dunes", "Arid", "The rest is rocky."),
      c("Jaisalmer", "Arid", "Most dunes."),
      c("Shekhawati", "Semi-arid", "One of the 4 parts."),
      c("Rocky hamada", "Arid", "Ramgarh, Pokaran, Lodurva."),
    ],
  },
  wind: {
    label: "Dune and wind",
    bins: ["Right angle", "Parallel", "Neither"],
    cards: [
      c("Transverse", "Right angle", "Most STABLE."),
      c("Barkhan", "Right angle", "Most MOVING."),
      c("Parabolic", "Right angle", "Most COMMON."),
      c("Linear", "Parallel", "Along a strong wind."),
      c("Seif", "Parallel", "A barkhan with one long arm."),
      c("Star", "Neither", "Wind from many sides."),
      c("Nebkha", "Neither", "Sand round a bush."),
      c("Barrier", "Neither", "Sand against a hill."),
    ],
  },
  belt: {
    label: "Bangar belt",
    bins: ["Luni basin", "Nagauri upland", "Shekhawati", "Ghaggar plain"],
    cards: [
      c("Godwar", "Luni basin", "From the Godwari dialect."),
      c("Nehad marsh", "Luni basin", "In Jalore."),
      c("Halophytes", "Luni basin", "Salt-loving plants near Balotra."),
      c("Hump belt", "Nagauri upland", "Too much fluoride."),
      c("Didwana lake", "Nagauri upland", "A salt lake."),
      c("Kantli river", "Shekhawati", "It dies in the sand."),
      c("Torawati", "Shekhawati", "Kantli river area."),
      c("Johad", "Shekhawati", "Raw well."),
      c("Nali or Paat", "Ghaggar plain", "Basin of the Ghaggar."),
      c("Kathi or Baggi soil", "Ghaggar plain", "Fertile loam."),
      c("Hanumangarh", "Ghaggar plain", "With Sri Ganganagar."),
      c("Churu", "Shekhawati", "With Sikar and Jhunjhunu."),
    ],
  },
};
const PAIR: Record<string, string[]> = { division: ["division", "dry"], dry: ["dry", "division"], wind: ["wind", "belt"], belt: ["belt", "wind"] };

/** Divisions, dry or half-dry, dunes and the Bangar belt. */
export default function DesertSort({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "division";
  return <SortGame title="Sort the clues" sets={Object.fromEntries(PAIR[first]!.map((k) => [k, SETS[k]!]))} first={first} />;
}

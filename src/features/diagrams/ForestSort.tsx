import type { DiagramProps } from "./Frame";
import SortGame, { card as c, type SortSet } from "./SortGame";

const SETS: Record<string, SortSet> = {
  count: {
    label: "What counts?",
    bins: ["Forest cover", "Tree cover", "Scrub", "Recorded forest only"],
    cards: [
      c("5 hectares, canopy 60%", "Forest cover", "More than 1 hectare and more than 10%."),
      c("2 hectares of thick trees on a private farm", "Forest cover", "The owner does not matter."),
      c("3 hectares, canopy 15%", "Forest cover", "Open forest, still above 10%."),
      c("A few trees around a village well", "Tree cover", "Small patch, under 1 hectare."),
      c("Trees along a city road", "Tree cover", "Small patches outside forest."),
      c("Half a hectare of mango trees", "Tree cover", "Under 1 hectare."),
      c("10 hectares, canopy 5%", "Scrub", "Below 10%."),
      c("Low bushes, canopy 8%", "Scrub", "Below 10%."),
      c("Government forest land with no trees", "Recorded forest only", "Forest on paper."),
      c("Bare sand owned by the Forest Department", "Recorded forest only", "Forest on paper."),
    ],
  },
  trees: {
    label: "Trees",
    bins: ["Khejri", "Rohida", "Mahua", "Tendu", "Khair", "Palash"],
    cards: [
      c("Loong", "Khejri", "Its leaves."),
      c("Sangri", "Khejri", "Its pods."),
      c("State tree", "Khejri", "1983."),
      c("State flower", "Rohida", "1983."),
      c("Maru sagwan", "Rohida", "Teak of the desert."),
      c("Kalpavriksha of the tribes", "Mahua", "The desert one is khejri."),
      c("Flowers for food and liquor", "Mahua", "Seeds give oil."),
      c("Bidi leaves", "Tendu", "Nationalised in 1974."),
      c("Timru fruit", "Tendu", "Same tree as bidi leaves."),
      c("Kattha", "Khair", "For paan."),
      c("Kathodi tribe", "Khair", "They make kattha."),
      c("Flame of the forest", "Palash", "Orange flowers."),
      c("Dhak", "Palash", "Its other name."),
    ],
  },
  parks: {
    label: "Parks",
    bins: ["Jaipur", "Udaipur", "Jodhpur", "Kota", "Bikaner"],
    cards: [
      c("Nahargarh park", "Jaipur", "Biological park."),
      c("Monkey valley", "Jaipur", "Galtaji."),
      c("Kishan Bagh", "Jaipur", "Plants of the dunes."),
      c("Smriti Van", "Jaipur", "Butterfly valley."),
      c("Sajjangarh park", "Udaipur", "Biological park."),
      c("Butterfly PARK", "Udaipur", "The butterfly VALLEY is in Jaipur."),
      c("Machia park", "Jodhpur", "Biological park."),
      c("CAZRI", "Jodhpur", "1959."),
      c("AFRI", "Jodhpur", "1987."),
      c("Abheda park", "Kota", "Biological park."),
      c("Oxygen park", "Kota", "Theme park."),
      c("Marudhara park", "Bikaner", "Biological park."),
    ],
  },
  mix: {
    label: "Mixed up",
    bins: ["Udaipur", "Alwar", "Churu", "Baran", "Sikar", "Bikaner"],
    cards: [
      c("Most forest cover", "Udaipur", "By area and by %."),
      c("Most RESERVED forest", "Udaipur", "On paper."),
      c("Most OPEN forest", "Udaipur", "Baran is 2nd."),
      c("Most VERY DENSE forest", "Alwar", "Sariska."),
      c("2nd in forest AREA", "Alwar", "2nd by % is Pratapgarh."),
      c("Least forest cover", "Churu", "By area and by %."),
      c("Tal Chhapar", "Churu", "Mochiya grass."),
      c("Most PROTECTED forest", "Baran", "On paper."),
      c("Biggest LOSS since 2021", "Baran", "Then Pratapgarh."),
      c("Biggest GAIN since 2021", "Sikar", "Most new forest cover."),
      c("Most UNCLASSED forest", "Bikaner", "On paper."),
      c("Bur grass", "Bikaner", "Fodder."),
    ],
  },
};
const PAIR: Record<string, string[]> = { count: ["count", "mix"], trees: ["trees", "parks"], parks: ["parks", "trees"], mix: ["mix", "trees"] };

/** Land, trees, parks and district records, one card at a time. */
export default function ForestSort({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "trees";
  return <SortGame title="Sort the cards" sets={Object.fromEntries(PAIR[first]!.map((k) => [k, SETS[k]!]))} first={first} />;
}

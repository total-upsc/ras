import type { DiagramProps } from "./Frame";
import PairMatch, { type PairSet } from "./PairMatch";

const SETS: Record<string, PairSet> = {
  numbers: {
    label: "Numbers",
    pairs: [
      ["5,920 km", "Whole boundary"],
      ["1,070 km", "Pakistan border"],
      ["4,850 km", "Border with 5 states"],
      ["826 km", "North to south"],
      ["869 km", "East to west"],
      ["3,42,239 sq km", "Area"],
      ["10.41%", "Share of India"],
      ["35 min 8 s", "Sunrise gap"],
      ["26 km", "Tropic of Cancer here"],
      ["3,323 km", "Full Radcliffe line"],
      ["464 km", "Jaisalmer and Pakistan"],
      ["89 km", "Punjab border"],
    ],
  },
  points: {
    label: "Places",
    pairs: [
      ["Konna", "North end"],
      ["Borkunda", "South end"],
      ["Katra", "West end"],
      ["Silana", "East end"],
      ["Gagrana", "Middle point"],
      ["Hindumalkot", "Radcliffe line starts"],
      ["Bakhasar", "Radcliffe line ends"],
      ["Mirzapur, UP", "India's time line"],
      ["Mangarh hills", "Dispute with Gujarat"],
      ["Banswara", "City nearest the Tropic"],
    ],
  },
  shapes: {
    label: "Shapes",
    pairs: [
      ["Hanumangarh", "Sofa"],
      ["Sikar", "Bowl"],
      ["Karauli", "Duck"],
      ["Dausa", "Bow"],
      ["Chittorgarh", "Horse-shoe"],
      ["Tonk", "Square"],
      ["Bhilwara", "Rectangle"],
      ["Rajsamand", "Tilak"],
      ["Rajasthan", "Rhombus, kite"],
    ],
  },
  words: {
    label: "Words",
    pairs: [
      ["Dhora", "Sand dune"],
      ["Talli", "Salty lake between dunes"],
      ["Thali", "Sandy upland, no river"],
      ["Khadin", "Bund, then crops"],
      ["Rann", "Salty marsh"],
      ["Bolson", "Basin among hills"],
      ["Oasis", "Water and plants"],
      ["Dhariyan", "Shifting dunes"],
      ["Erg", "Sea of sand"],
      ["Hamada", "Bare rock"],
      ["Reg", "Gravel and pebbles"],
      ["Beed", "Grassland"],
      ["Johad", "Raw well"],
      ["Nehad", "Marsh of the Luni"],
      ["Torawati", "Kantli river area"],
    ],
  },
  places: {
    label: "Places",
    pairs: [
      ["Bap", "Boulder clay"],
      ["Akal", "Wood fossils"],
      ["Chandan", "Water pot of the Thar"],
      ["Pushkar", "Barrier dunes"],
      ["Pokaran", "Nuclear tests"],
      ["Sambhar", "Bolson"],
      ["Bhaleri, Churu", "Barkhan dunes"],
      ["Suratgarh", "Star dunes"],
      ["Gadisar", "Oasis"],
      ["Mahajan", "Firing range"],
      ["Balotra", "Luni turns salty"],
    ],
  },
  life: {
    label: "Desert life",
    pairs: [
      ["Camel festival", "Bikaner"],
      ["Maru festival", "Jaisalmer"],
      ["Thar festival", "Barmer"],
      ["Marwar festival", "Jodhpur"],
      ["Sewan grass", "Godawan bird"],
      ["Khadin", "Paliwal Brahmins"],
      ["Fluoride in water", "Hump belt"],
      ["Barkhan", "March of the desert"],
      ["Pivna", "Desert snake"],
    ],
  },
};
const GROUPS = [
  ["numbers", "points", "shapes"],
  ["words", "places", "life"],
];

/** Numbers, places, shapes and desert words to match. */
export default function GeoPairs({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "numbers";
  const group = GROUPS.find((g) => g.includes(first))!;
  return <PairMatch title="Match the pairs" sets={Object.fromEntries(group.map((k) => [k, SETS[k]!]))} first={first} />;
}

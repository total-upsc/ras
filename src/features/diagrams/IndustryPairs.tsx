import type { DiagramProps } from "./Frame";
import PairMatch, { type PairSet } from "./PairMatch";

const SETS: Record<string, PairSet> = {
  units: {
    label: "Factories",
    pairs: [
      ["Wagon factory", "Bharatpur"],
      ["Ball bearings", "Jaipur"],
      ["Machine tools (HMT)", "Ajmer"],
      ["Copper", "Khetri"],
      ["Zinc", "Debari"],
      ["Urea", "Gadepan, Kota"],
      ["DAP fertiliser", "Kapasan"],
      ["Pyrite", "Saladipura, Sikar"],
      ["Sodium sulphate", "Didwana"],
      ["Fluorspar", "Dungarpur"],
    ],
  },
  forest: {
    label: "Forest",
    pairs: [
      ["Bidi", "Tendu leaves"],
      ["Kattha", "Khair"],
      ["Tussar silk", "Arjun, asan"],
      ["Gum", "Kumat"],
      ["Carved furniture", "Rohida, sagwan"],
      ["Liquor, medicine", "Mahua"],
    ],
  },
  parks: {
    label: "Parks",
    pairs: [
      ["Mega food", "Rupangarh"],
      ["Apparel", "Jagatpura"],
      ["Floral", "Khushkhera"],
      ["Hosiery", "Chopanki"],
      ["Medical devices", "Boranada"],
      ["Solar panel", "Kankani"],
      ["Leather", "Manpura-Macheri"],
      ["Petro zone", "Pachpadra"],
      ["Software", "Kanakpura"],
      ["Spice", "Mathania"],
      ["Japanese", "Neemrana"],
      ["Korean", "Ghiloth"],
    ],
  },
  centres: {
    label: "Centres",
    pairs: [
      ["Carpet design", "Jaipur"],
      ["Textile design", "Bhilwara"],
      ["Footwear design", "Mandore"],
      ["NIFT", "Jodhpur"],
      ["Ceramic research", "Bikaner"],
      ["Sheep and wool research", "Avikanagar, Tonk"],
    ],
  },
  odop: {
    label: "One product",
    pairs: [
      ["Pratapgarh", "Thewa"],
      ["Kota", "Kota Doria"],
      ["Jhalawar", "Kota stone"],
      ["Baran", "Garlic"],
      ["Phalodi", "Sonamukhi"],
      ["Nagaur", "Pan methi"],
      ["Bikaner", "Namkeen"],
      ["Tonk", "Slate"],
      ["Barmer", "Kashidakari"],
      ["Jaisalmer", "Yellow stone"],
      ["Churu", "Wood"],
      ["Jaipur", "Gems"],
      ["Sri Ganganagar", "Mustard oil"],
      ["Alwar", "Auto parts"],
    ],
  },
  sex: {
    label: "Sex ratio",
    pairs: [
      ["Highest, all", "Dungarpur"],
      ["Highest, villages", "Pali"],
      ["Highest, towns", "Tonk"],
      ["Highest, children", "Banswara"],
      ["Lowest, all", "Dholpur"],
      ["Lowest, towns", "Jaisalmer"],
      ["Lowest, children", "Jhunjhunu"],
    ],
  },
  read: {
    label: "Literacy",
    pairs: [
      ["Highest, all and women", "Kota"],
      ["Highest, men and villages", "Jhunjhunu"],
      ["Highest, towns", "Udaipur"],
      ["Lowest, all and women", "Jalore"],
      ["Lowest, villages", "Sirohi"],
      ["Lowest, towns", "Nagaur"],
    ],
  },
  faith: {
    label: "Religion",
    pairs: [
      ["Hindu share", "Dausa"],
      ["Muslim share", "Jaisalmer"],
      ["Sikh share", "Sri Ganganagar"],
      ["Jain share", "Udaipur"],
      ["Christian share", "Banswara"],
      ["Buddhist share", "Alwar"],
    ],
  },
};
const PAIR: Record<string, string[]> = {
  units: ["units", "forest"],
  forest: ["forest", "units"],
  parks: ["parks", "centres"],
  odop: ["odop"],
  sex: ["sex", "read"],
  read: ["read", "sex"],
  faith: ["faith"],
};
const TITLE: Record<string, string> = {
  sex: "Which district?",
  read: "Which district?",
  faith: "Highest share: which district?",
  odop: "District and its product",
};

/** Factories, forest goods, parks, district products and census winners. */
export default function IndustryPairs({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "units";
  return <PairMatch title={TITLE[first] ?? "Match the pairs"} sets={Object.fromEntries(PAIR[first]!.map((k) => [k, SETS[k]!]))} first={first} />;
}

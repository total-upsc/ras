import type { DiagramProps } from "./Frame";
import PairMatch, { type PairSet } from "./PairMatch";

const SETS: Record<string, PairSet> = {
  place: {
    label: "District",
    pairs: [
      ["Suratgarh", "Sri Ganganagar"],
      ["Kalisindh", "Jhalawar"],
      ["Kawai", "Baran"],
      ["Giral", "Barmer"],
      ["Barsingsar", "Bikaner"],
      ["Ramgarh gas", "Jaisalmer"],
      ["Rawatbhata", "Chittorgarh"],
      ["Bhadla", "Phalodi"],
      ["Harsh wind", "Sikar"],
      ["Devgarh wind", "Pratapgarh"],
    ],
  },
  who: {
    label: "Who",
    pairs: [
      ["Rawatbhata", "Canada"],
      ["Giral", "Germany"],
      ["Kawai", "Adani"],
      ["Barsingsar", "Neyveli"],
      ["Kapurdi-Jalipa", "JSW"],
      ["Anta gas", "NTPC"],
      ["Banswara nuclear", "ASHVINI"],
      ["Wind, most money", "Suzlon"],
      ["Refinery", "HPCL + state"],
    ],
  },
  first: {
    label: "First",
    pairs: [
      ["Thermal", "Kota"],
      ["Gas", "Anta"],
      ["State gas", "Ramgarh"],
      ["Wind", "Amar Sagar"],
      ["Biomass", "Padampur"],
      ["Private solar", "Khinvsar"],
      ["Railway wind", "Kodiyasar"],
    ],
  },
  river: {
    label: "River",
    pairs: [
      ["Bhakra", "Satluj"],
      ["Pong", "Beas"],
      ["Salal", "Chenab"],
      ["Uri", "Jhelum"],
      ["Chamera", "Ravi"],
      ["Tehri", "Bhagirathi"],
      ["Tanakpur", "Sharda"],
    ],
  },
};
const GROUP: Record<string, string[]> = { place: ["place", "who"], who: ["who", "first"], first: ["first", "who"], river: ["river"] };
const TITLE: Record<string, string> = { place: "Match the station", who: "Match the station", first: "Who was first?", river: "Project and river" };

/** Stations with districts, helpers and firsts of energy. */
export default function EnergyPairs({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "place";
  return <PairMatch title={TITLE[first]!} sets={Object.fromEntries((GROUP[first] ?? [first]).map((k) => [k, SETS[k]!]))} first={first} />;
}

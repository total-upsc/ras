import type { DiagramProps } from "./Frame";
import SortGame, { type SortSet } from "./SortGame";

const SETS: Record<string, SortSet> = {
  kind: {
    label: "Kind",
    bins: ["Old, never ends", "Old, will end", "New, never ends", "New, will end"],
    cards: [
      { name: "Water", to: "Old, never ends", note: "Old method, but renewable." },
      { name: "Coal", to: "Old, will end", note: "Fossil fuel." },
      { name: "Lignite", to: "Old, will end", note: "Brown coal." },
      { name: "Natural gas", to: "Old, will end", note: "Fossil fuel." },
      { name: "Petroleum", to: "Old, will end", note: "Fossil fuel." },
      { name: "Sun", to: "New, never ends", note: "Renewable." },
      { name: "Wind", to: "New, never ends", note: "Renewable." },
      { name: "Biogas", to: "New, never ends", note: "From dung." },
      { name: "Biomass", to: "New, never ends", note: "From farm waste." },
      { name: "Tide", to: "New, never ends", note: "From the sea." },
      { name: "Nuclear", to: "New, will end", note: "New method, but uranium will finish." },
    ],
  },
  fuel: {
    label: "Fuel",
    bins: ["Coal", "Lignite", "Gas", "Nuclear"],
    cards: [
      { name: "Suratgarh", to: "Coal", note: "Largest." },
      { name: "Kota", to: "Coal", note: "First, 1983." },
      { name: "Kawai", to: "Coal", note: "Adani." },
      { name: "Kalisindh", to: "Coal", note: "Jhalawar." },
      { name: "Giral", to: "Lignite", note: "Barmer." },
      { name: "Barsingsar", to: "Lignite", note: "Bikaner." },
      { name: "Kapurdi-Jalipa", to: "Lignite", note: "Private." },
      { name: "Anta", to: "Gas", note: "First gas station." },
      { name: "Ramgarh", to: "Gas", note: "Jaisalmer." },
      { name: "Dholpur", to: "Gas", note: "2007." },
      { name: "Rawatbhata", to: "Nuclear", note: "Chittorgarh." },
    ],
  },
  kusum: {
    label: "KUSUM",
    bins: ["Part A", "Part B", "Part C"],
    cards: [
      { name: "Small solar plant on waste land", to: "Part A", note: "A = Acre." },
      { name: "0.5 to 2 MW", to: "Part A", note: "Within 5 km of a sub-station." },
      { name: "Pump with no wire", to: "Part B", note: "B = Bore pump." },
      { name: "50,000 pumps in budget 2026-27", to: "Part B", note: "Off-grid." },
      { name: "Pump joined to the grid", to: "Part C", note: "C = Connected." },
      { name: "Solar for a farm feeder", to: "Part C", note: "The whole line of pumps." },
    ],
  },
  company: {
    label: "Company",
    bins: ["Utpadan", "Prasaran", "Vitaran", "RREC"],
    cards: [
      { name: "Makes power", to: "Utpadan", note: "Utpadan = produce." },
      { name: "Runs state thermal stations", to: "Utpadan", note: "Generation." },
      { name: "Big high-voltage lines", to: "Prasaran", note: "Prasaran = transmit." },
      { name: "Sells power to homes", to: "Vitaran", note: "Vitaran = distribute." },
      { name: "Has three companies", to: "Vitaran", note: "Jaipur, Ajmer, Jodhpur." },
      { name: "Solar and wind work", to: "RREC", note: "Renewable energy." },
      { name: "Made from REDA + RSPCL", to: "RREC", note: "9 August 2002." },
    ],
  },
};
const GROUP: Record<string, string[]> = { kind: ["kind"], fuel: ["fuel"], kusum: ["kusum", "company"], company: ["company", "kusum"] };
const TITLE: Record<string, string> = { kind: "Which kind of energy?", fuel: "Which fuel?", kusum: "Which part?", company: "Which company?" };

/** Kinds of energy, fuels, farmer schemes and power companies. */
export default function EnergySort({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "kind";
  return <SortGame title={TITLE[first]!} sets={Object.fromEntries((GROUP[first] ?? [first]).map((k) => [k, SETS[k]!]))} first={first} />;
}

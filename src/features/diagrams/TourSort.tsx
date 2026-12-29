import type { DiagramProps } from "./Frame";
import SortGame, { type SortSet } from "./SortGame";

const SETS: Record<string, SortSet> = {
  circuit: {
    label: "Circuit",
    bins: ["Desert Triangle", "Godwar", "Mewar", "Hadoti", "Shekhawati"],
    cards: [
      { name: "Jaisalmer", to: "Desert Triangle", note: "West corner." },
      { name: "Bikaner", to: "Desert Triangle", note: "North corner." },
      { name: "Jodhpur", to: "Desert Triangle", note: "South corner." },
      { name: "Mount Abu", to: "Godwar", note: "RAS 2024." },
      { name: "Ranakpur", to: "Godwar", note: "RAS 2024." },
      { name: "Chittorgarh", to: "Mewar", note: "Fort." },
      { name: "Nathdwara", to: "Mewar", note: "Rajsamand." },
      { name: "Bundi", to: "Hadoti", note: "Stepwells." },
      { name: "Jhalawar", to: "Hadoti", note: "Gagron." },
      { name: "Mandawa havelis", to: "Shekhawati", note: "Jhunjhunu." },
    ],
  },
  god: {
    label: "Religious",
    bins: ["Balaji", "Krishna", "Buddha"],
    cards: [
      { name: "Salasar", to: "Balaji", note: "Churu." },
      { name: "Mehandipur", to: "Balaji", note: "Dausa." },
      { name: "Pandupol", to: "Balaji", note: "Alwar." },
      { name: "Samod", to: "Balaji", note: "Jaipur." },
      { name: "Khatu Shyam", to: "Krishna", note: "Sikar." },
      { name: "Nathdwara", to: "Krishna", note: "Rajsamand." },
      { name: "Govind Dev", to: "Krishna", note: "Jaipur." },
      { name: "Bairath", to: "Buddha", note: "Kotputli-Behror." },
      { name: "Kolvi caves", to: "Buddha", note: "Jhalawar." },
    ],
  },
  list: {
    label: "Which list?",
    bins: ["World Heritage", "Intangible list", "GSI rock site", "On no list"],
    cards: [
      { name: "Keoladeo", to: "World Heritage", note: "1985." },
      { name: "Jantar Mantar", to: "World Heritage", note: "2010." },
      { name: "Gagron fort", to: "World Heritage", note: "2013." },
      { name: "Jaipur city", to: "World Heritage", note: "2019." },
      { name: "Kalbeliya dance", to: "Intangible list", note: "2010." },
      { name: "Akal wood fossils", to: "GSI rock site", note: "Jaisalmer." },
      { name: "Ramgarh crater", to: "GSI rock site", note: "Baran." },
      { name: "Zawar", to: "GSI rock site", note: "Udaipur." },
      { name: "Mehrangarh fort", to: "On no list", note: "Not in the six forts." },
      { name: "City Palace, Udaipur", to: "On no list", note: "Udaipur has no World Heritage place." },
    ],
  },
  card: {
    label: "Geopark check",
    bins: ["Green card", "Yellow card", "Red card"],
    cards: [
      { name: "All good at the check", to: "Green card", note: "4 more years." },
      { name: "Status runs 4 more years", to: "Green card", note: "Next check after that." },
      { name: "Signs and guides are missing", to: "Yellow card", note: "Repair it." },
      { name: "Two years to improve", to: "Yellow card", note: "A warning." },
      { name: "Nothing improved after a warning", to: "Red card", note: "Too late." },
      { name: "Name of geopark is lost", to: "Red card", note: "Out of the network." },
    ],
  },
};
const GROUP: Record<string, string[]> = { circuit: ["circuit", "god"], god: ["god", "circuit"], list: ["list"], card: ["card"] };
const TITLE: Record<string, string> = { circuit: "Which circuit?", god: "Which circuit?", list: "Which list is it on?", card: "Which card?" };

/** Circuits, heritage lists, months and geopark cards. */
export default function TourSort({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "circuit";
  return <SortGame title={TITLE[first]!} sets={Object.fromEntries((GROUP[first] ?? [first]).map((k) => [k, SETS[k]!]))} first={first} />;
}

import type { DiagramProps } from "./Frame";
import PairMatch, { type PairSet } from "./PairMatch";

const SETS: Record<string, PairSet> = {
  place: {
    label: "Famous place",
    pairs: [
      ["Machkund", "Dholpur"],
      ["Sundha Mata", "Jalore"],
      ["Tripura Sundari", "Banswara"],
      ["Lohargal", "Jhunjhunu"],
      ["Gogamedi", "Hanumangarh"],
      ["Kiradu", "Barmer"],
      ["Diggi Kalyan Ji", "Tonk"],
      ["Delwara", "Sirohi"],
      ["Lalgarh palace", "Bikaner"],
      ["Kaila Devi", "Karauli"],
      ["Gagron", "Jhalawar"],
    ],
  },
  new: {
    label: "New district",
    pairs: [
      ["Nakoda", "Balotra"],
      ["Khichan cranes", "Phalodi"],
      ["Jaisamand lake", "Salumber"],
      ["Bairath", "Kotputli-Behror"],
      ["Deeg palace", "Deeg"],
      ["Todgarh", "Beawar"],
      ["Didwana lake", "Didwana-Kuchaman"],
    ],
  },
  fair: {
    label: "Festival",
    pairs: [
      ["Matsya", "Alwar"],
      ["Brij", "Bharatpur"],
      ["Maru", "Jaisalmer"],
      ["Marwar", "Jodhpur"],
      ["Thar", "Barmer"],
      ["Kajali Teej", "Bundi"],
      ["Chandrabhaga", "Jhalawar"],
      ["Dussehra", "Kota"],
      ["Beneshwar", "Dungarpur"],
      ["Camel", "Bikaner"],
    ],
  },
  scheme: {
    label: "Scheme",
    pairs: [
      ["HRIDAY", "Ajmer"],
      ["PRASAD", "Ajmer-Pushkar"],
      ["First heritage hotel", "Ajit Bhawan"],
      ["Training with Singapore", "Udaipur"],
      ["Best Tourism Village", "Devmali"],
      ["Swadesh Darshan 2.0", "Bundi, Jodhpur"],
      ["Mewar Complex", "Maharana Pratap"],
    ],
  },
  rock: {
    label: "Rock site",
    pairs: [
      ["Akal", "Wood fossil"],
      ["Satur", "Boundary fault"],
      ["Ramgarh", "Meteorite hole"],
      ["Zawar", "Old zinc smelting"],
      ["Rajpura-Dariba", "Gossan"],
      ["Sendra", "Granite shapes"],
      ["Bhojunda", "Algae marks"],
      ["Kishangarh", "Nepheline syenite"],
    ],
  },
};
const GROUP: Record<string, string[]> = { place: ["place", "new"], new: ["new", "place"], fair: ["fair"], scheme: ["scheme"], rock: ["rock"] };
const TITLE: Record<string, string> = {
  place: "Place and district",
  new: "Place and new district",
  fair: "Festival and district",
  scheme: "Scheme and place",
  rock: "Site and its fame",
};

/** Places with districts, festivals, schemes and rock sites. */
export default function TourPairs({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "place";
  return <PairMatch title={TITLE[first]!} sets={Object.fromEntries((GROUP[first] ?? [first]).map((k) => [k, SETS[k]!]))} first={first} />;
}

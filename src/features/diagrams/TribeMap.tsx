import PlaceMap, { dot, type Dot, type PlaceSet } from "./PlaceMap";

const all = (color: string, dots: Dot[]) => dots.map((x) => ({ ...x, color }));
const SETS: Record<string, PlaceSet> = {
  tribes: {
    label: "Tribes",
    mark: "site",
    aravalli: true,
    key: [
      ["Scheduled Tribe", "#4f9d5a"],
      ["Scheduled Caste", "#b0568f"],
    ],
    dots: [
      ...all("#4f9d5a", [
        dot("Meena", 76.35, 26.75, "LARGEST tribe", "Udaipur, Jaipur, Dausa, Karauli."),
        dot("Bhil", 74.45, 23.5, "Second largest, most in BANSWARA", "Banswara, Dungarpur, Udaipur."),
        dot("Garasia", 72.85, 24.6, "ABU ROAD side", "Sirohi, Udaipur, Pali."),
        dot("Sahariya", 77.1, 25.2, "Only PVTG, BARAN", "Shahbad and Kishanganj.", true),
        dot("Damor", 73.75, 23.7, "Small tribe of DUNGARPUR", "Then Banswara."),
        dot("Kathodi", 73.4, 24.3, "Very small tribe of UDAIPUR", "House: kholara."),
      ]),
      ...all("#b0568f", [
        dot("Sansi", 77.3, 27.2, "BHARATPUR side, on the 2013 re-exam map", "Scheduled Caste in the official list.", true),
        dot("Kanjar", 75.9, 24.9, "KOTA, Bundi and Jhalawar", "Scheduled Caste in the official list."),
      ]),
    ],
  },
};

/** Main homes of the tribes. */
export default function TribeMap() {
  return <PlaceMap title="Homes of the tribes" sets={SETS} first="tribes" />;
}

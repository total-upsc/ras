import SortGame, { card as c, type SortSet } from "./SortGame";

const SETS: Record<string, SortSet> = {
  words: {
    label: "Words",
    bins: ["Bhil", "Garasia", "Meena", "Sahariya", "Kathodi"],
    cards: [
      c("Gameti", "Bhil", "Village head."),
      c("Tapara", "Bhil", "House."),
      c("Paal", "Bhil", "Big village. Garasia use the word too."),
      c("Beneshwar fair", "Bhil", "Mahi, Som, Jakham."),
      c("Gavri", "Bhil", "Dance and festival."),
      c("Gher", "Garasia", "House."),
      c("Hari Bhawri", "Garasia", "Farming together."),
      c("Valar", "Garasia", "Dance."),
      c("Chaurasi", "Meena", "Council."),
      c("Largest tribe", "Meena", "47%."),
      c("Sitabari fair", "Sahariya", "Baran."),
      c("Only PVTG", "Sahariya", "Baran."),
      c("Kholara", "Kathodi", "House."),
    ],
  },
  home: {
    label: "Homes",
    bins: ["Bhil", "Garasia", "Meena", "Sahariya", "Damor"],
    cards: [
      c("Banswara", "Bhil", "Most Bhils live here."),
      c("Abu Road", "Garasia", "Sirohi."),
      c("Pindwara", "Garasia", "Sirohi."),
      c("Dausa", "Meena", "East."),
      c("Karauli", "Meena", "East."),
      c("Shahbad", "Sahariya", "Baran."),
      c("Kishanganj", "Sahariya", "Baran."),
      c("Simalwara", "Damor", "Dungarpur."),
    ],
  },
};

/** Words, fairs and homes of the tribes. */
export default function TribeSort() {
  return <SortGame title="Whose is it?" sets={SETS} first="words" />;
}

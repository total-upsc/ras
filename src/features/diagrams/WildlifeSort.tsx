import type { DiagramProps } from "./Frame";
import SortGame, { card as c, type SortSet } from "./SortGame";

const SETS: Record<string, SortSet> = {
  famous: {
    label: "Sanctuary",
    bins: ["Tal Chhapar", "Sitamata", "Kumbhalgarh", "Mount Abu", "Jaisamand", "Desert NP"],
    cards: [
      c("Blackbuck", "Tal Chhapar", "Churu."),
      c("Mochiya grass", "Tal Chhapar", "Food of the blackbuck."),
      c("Flying squirrel", "Sitamata", "Pratapgarh."),
      c("Jakham dam", "Sitamata", "Teak forest around it."),
      c("Wolf", "Kumbhalgarh", "Rajsamand side."),
      c("Ranakpur temple", "Kumbhalgarh", "Inside the sanctuary."),
      c("Junglefowl", "Mount Abu", "Sirohi."),
      c("Green munia", "Mount Abu", "Sirohi."),
      c("Ruthi Rani palace", "Jaisamand", "Udaipur."),
      c("Leopard by a big lake", "Jaisamand", "Udaipur."),
      c("Godawan", "Desert NP", "Jaisalmer and Barmer."),
      c("Largest sanctuary", "Desert NP", "3,162 sq km."),
    ],
  },
  reserves: {
    label: "Reserve",
    bins: ["Baran", "Nagaur", "Jhunjhunu", "Udaipur", "Jodhpur", "Jalore"],
    cards: [
      c("Sorsan", "Baran", "Not Bundi! RAS 2024."),
      c("Shahabad", "Baran", "2nd largest."),
      c("Banjh Amli", "Baran", "146 sq km."),
      c("Gogelav", "Nagaur", "RAS 2016 and 2021."),
      c("Rotu", "Nagaur", "Like Gogelav."),
      c("Mansa Mata", "Jhunjhunu", "RAS 2024 list."),
      c("Bansiyal-Khetri", "Jhunjhunu", "Near the copper town."),
      c("Baghdarrah", "Udaipur", "Crocodile."),
      c("Mahseer", "Udaipur", "Fish of Badi lake."),
      c("Guda Bishnoiyan", "Jodhpur", "RAS 2016."),
      c("Khejadli Kala", "Jodhpur", "Newest, January 2026."),
      c("Rankhar", "Jalore", "Wild ass."),
    ],
  },
  more: {
    label: "More",
    bins: ["Bikaner", "Tonk", "Sikar", "Pali", "Bhilwara", "Ajmer"],
    cards: [
      c("Jodbeed Gadhwala", "Bikaner", "Vultures."),
      c("Bisalpur", "Tonk", "First, 2008."),
      c("Baleshwar", "Sikar", "Largest."),
      c("Beed Fatehpur", "Sikar", "Grass field."),
      c("Jawai Bandh", "Pali", "Leopard."),
      c("Hamirgarh", "Bhilwara", "RAS 2024 list."),
      c("Asop", "Bhilwara", "2024."),
      c("Kharmor", "Ajmer", "Lesser florican."),
      c("Ganga Bhairav Ghati", "Ajmer", "2023."),
    ],
  },
  status: {
    label: "Danger",
    bins: ["Critically Endangered", "Endangered", "Vulnerable", "Least Concern"],
    cards: [
      c("Godawan", "Critically Endangered", "G of G-K-G."),
      c("Kharmor", "Critically Endangered", "K of G-K-G."),
      c("Gharial", "Critically Endangered", "G of G-K-G."),
      c("Tiger", "Endangered", "One step less."),
      c("Gangetic dolphin", "Endangered", "Lives in the Chambal."),
      c("Leopard", "Vulnerable", "More of them than tigers."),
      c("Sloth bear", "Vulnerable", "Mount Abu, Sundha Mata."),
      c("Chousingha", "Vulnerable", "Four horns."),
      c("Kurja", "Least Concern", "Winter guest."),
      c("Caracal", "Least Concern", "Rare in India, safe in the world."),
    ],
  },
  mix: {
    label: "Records",
    bins: ["National park", "Sanctuary", "Conservation reserve", "Tiger reserve"],
    cards: [
      c("Ranthambore is the largest", "National park", "282 sq km; Keoladeo is the smallest."),
      c("Keoladeo is the smallest", "National park", "29 sq km."),
      c("Rajasthan has 3", "National park", "R-K-M."),
      c("Desert NP is the largest", "Sanctuary", "By law it is not a national park."),
      c("Sajjangarh is the smallest", "Sanctuary", "About 5 sq km."),
      c("Rajasthan has 26", "Sanctuary", "3 - 26 - 40 - 0 - 5."),
      c("Bisalpur is the first", "Conservation reserve", "2008."),
      c("Baleshwar is the largest", "Conservation reserve", "Sikar."),
      c("Rajasthan has 40", "Conservation reserve", "3 - 26 - 40 - 0 - 5."),
      c("Dholpur-Karauli is the newest", "Tiger reserve", "2023."),
      c("Rajasthan has 5", "Tiger reserve", "R-S-M-R-D."),
    ],
  },
};
const PAIR: Record<string, string[]> = { famous: ["famous", "status"], reserves: ["reserves", "more"], status: ["status", "famous"], mix: ["mix", "reserves"] };

/** Animals, reserves and records, one card at a time. */
export default function WildlifeSort({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "famous";
  return <SortGame title="Sort the cards" sets={Object.fromEntries(PAIR[first]!.map((k) => [k, SETS[k]!]))} first={first} />;
}

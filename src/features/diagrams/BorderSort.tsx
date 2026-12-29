import type { DiagramProps } from "./Frame";
import SortGame, { card as c, type SortSet } from "./SortGame";

const SETS: Record<string, SortSet> = {
  neighbour: {
    label: "Neighbour",
    bins: ["Pakistan", "Haryana", "Uttar Pradesh", "Madhya Pradesh", "Gujarat"],
    cards: [
      c("Bikaner", "Pakistan", "GaBi PhaJaBa."),
      c("Phalodi", "Pakistan", "The shortest Pakistan border."),
      c("Jaisalmer", "Pakistan", "The longest Pakistan border, 464 km."),
      c("Churu", "Haryana", "Shekhawati side."),
      c("Jhunjhunu", "Haryana", "Shekhawati side."),
      c("Kotputli-Behror", "Haryana", "It took Jaipur's part in 2023."),
      c("Khairthal-Tijara", "Haryana", "Cut from Alwar."),
      c("Bharatpur", "Uttar Pradesh", "The Haryana part is now with Deeg."),
      c("Karauli", "Madhya Pradesh", "Across the Chambal."),
      c("Baran", "Madhya Pradesh", "Hadoti."),
      c("Jhalawar", "Madhya Pradesh", "The longest state border, about 520 km."),
      c("Bhilwara", "Madhya Pradesh", "Only about 16 km."),
      c("Pratapgarh", "Madhya Pradesh", "South-east."),
      c("Udaipur", "Gujarat", "South."),
      c("Sirohi", "Gujarat", "Mount Abu side."),
      c("Jalore", "Gujarat", "South-west."),
    ],
  },
  special: {
    label: "Special cases",
    bins: ["Two states", "Pakistan + a state", "Meets MP twice", "No outside border"],
    cards: [
      c("Hanumangarh", "Two states", "Punjab and Haryana."),
      c("Deeg", "Two states", "Haryana and UP."),
      c("Dholpur", "Two states", "UP and MP."),
      c("Banswara", "Two states", "MP and Gujarat."),
      c("Sri Ganganagar", "Pakistan + a state", "Pakistan and Punjab."),
      c("Barmer", "Pakistan + a state", "Pakistan and Gujarat, only 14 km."),
      c("Kota", "Meets MP twice", "Its border bends in and out."),
      c("Chittorgarh", "Meets MP twice", "The district is in two parts."),
      c("Ajmer", "No outside border", "Inside the state."),
      c("Jaipur", "No outside border", "Its Haryana part went to Kotputli-Behror."),
      c("Jodhpur", "No outside border", "Its Pakistan part went to Phalodi."),
      c("Bundi", "No outside border", "In Hadoti, but it does not touch MP."),
      c("Tonk", "No outside border", "Inside the state."),
      c("Nagaur", "No outside border", "The heart of Rajasthan."),
    ],
  },
};

/** Which neighbour does the district touch, and the special cases. */
export default function BorderSort({ props }: DiagramProps) {
  return <SortGame title="Sort the districts" sets={SETS} first={(props?.set as string) ?? "neighbour"} />;
}

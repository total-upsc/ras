import type { DiagramProps } from "./Frame";
import PlaceMap, { dot, type Dot, type PlaceSet } from "./PlaceMap";

const d = (color: string, ...a: Parameters<typeof dot>): Dot => ({ ...dot(...a), color });
const SETS: Record<string, PlaceSet> = {
  circuit: {
    label: "Circuits",
    mark: "site",
    aravalli: true,
    key: [
      ["Desert Triangle", "#d9a63a"],
      ["Godwar", "#d2503c"],
      ["Mewar", "#8a6fc0"],
      ["Hadoti", "#4f9d8a"],
      ["Other", "#8a8f98"],
    ],
    dots: [
      d("#d9a63a", "Jaisalmer", 70.92, 26.92, "Desert Triangle, the FAR WEST corner", "Golden fort."),
      d("#d9a63a", "Bikaner", 73.3, 28.02, "Desert Triangle, the NORTH corner", "Camel festival."),
      d("#d9a63a", "Jodhpur", 73.02, 26.27, "Desert Triangle, the SOUTH corner", "Mehrangarh."),
      d("#d2503c", "Mount Abu", 72.72, 24.6, "HILL STATION of the Godwar circuit", "RAS 2024."),
      d("#d2503c", "Ranakpur", 73.47, 25.12, "JAIN temple of the Godwar circuit", "Pali. RAS 2024."),
      d("#8a6fc0", "Udaipur", 73.7, 24.55, "City of LAKES, Mewar circuit", "With Kumbhalgarh and Nathdwara."),
      d("#8a6fc0", "Chittorgarh", 74.63, 24.9, "Big FORT of the Mewar circuit", "World Heritage."),
      d("#4f9d8a", "Kota", 75.95, 25.1, "Hadoti circuit, on the CHAMBAL", "With Bundi and Jhalawar."),
      d("#4f9d8a", "Bundi", 75.6, 25.45, "Hadoti circuit, city of STEPWELLS", "Kajali Teej."),
      d("#8a8f98", "Mandawa", 75.15, 28.05, "SHEKHAWATI circuit, painted havelis", "Jhunjhunu."),
      d("#8a8f98", "Pushkar", 74.55, 26.49, "MERWARA circuit, holy lake", "Ajmer."),
      d("#8a8f98", "Jaipur", 75.8, 26.9, "DHUNDHAR circuit, the capital", "With Amber and Abhaneri."),
      d("#8a8f98", "Sariska", 76.4, 27.35, "ALWAR circuit, tiger forest", "With Siliserh."),
      d("#8a8f98", "Keoladeo", 77.5, 27.16, "BHARATPUR circuit, bird park", "With Deeg and Dholpur.", true),
    ],
  },
  holy: {
    label: "Holy places",
    short: "Holy",
    mark: "site",
    aravalli: true,
    key: [
      ["Balaji", "#d2503c"],
      ["Krishna", "#3f97d6"],
      ["Buddha", "#e0762f"],
      ["Pilgrim", "#8a6fc0"],
    ],
    dots: [
      d("#d2503c", "Salasar", 74.72, 27.72, "BALAJI of CHURU", "Churu."),
      d("#d2503c", "Mehandipur", 76.75, 27.0, "BALAJI of DAUSA", "Dausa."),
      d("#d2503c", "Pandupol", 76.45, 27.35, "BALAJI inside the forest of ALWAR", "Sariska."),
      d("#d2503c", "Samod", 75.8, 27.2, "BALAJI on a hill of JAIPUR", "Jaipur."),
      d("#3f97d6", "Khatu Shyam", 75.4, 27.4, "MOST VISITED temple, KRISHNA circuit", "Sikar, 258 lakh visits in 2025."),
      d("#3f97d6", "Nathdwara", 73.82, 24.93, "KRISHNA circuit, RAJSAMAND", "Pichwai paintings."),
      d("#3f97d6", "Govind Dev", 75.78, 26.85, "KRISHNA temple of the CAPITAL", "Jaipur."),
      d("#e0762f", "Bairath", 76.15, 27.55, "BUDDHA circuit in the NORTH-EAST", "Kotputli-Behror, once Jaipur."),
      d("#e0762f", "Kolvi caves", 75.9, 24.1, "BUDDHA circuit in the SOUTH", "Jhalawar."),
      d("#8a6fc0", "Pushkar", 74.5, 26.58, "PILGRIM circuit, holy lake", "Ajmer.", true),
      d("#8a6fc0", "Ajmer", 74.7, 26.38, "PILGRIM circuit, the DARGAH", "PRASAD scheme."),
      d("#8a6fc0", "Mahavirji", 76.95, 26.65, "PILGRIM circuit, JAIN place of KARAULI", "Karauli."),
    ],
  },
  heritage: {
    label: "World Heritage",
    short: "Heritage",
    mark: "site",
    aravalli: true,
    key: [
      ["Hill fort", "#d2503c"],
      ["City", "#d9a63a"],
      ["Nature", "#5f9e62"],
    ],
    dots: [
      d("#d2503c", "Chittorgarh", 74.63, 24.9, "Hill fort, once capital of MEWAR", "2013."),
      d("#d2503c", "Kumbhalgarh", 73.58, 25.15, "Hill fort of RAJSAMAND", "2013."),
      d("#d2503c", "Ranthambore", 76.45, 26.02, "Hill fort inside a TIGER park", "Sawai Madhopur, 2013."),
      d("#d2503c", "Gagron", 76.18, 24.63, "WATER fort of JHALAWAR", "2013."),
      d("#d2503c", "Amber", 75.9, 27.1, "Hill fort just NORTH of the capital", "Jaipur, 2013."),
      d("#d2503c", "Jaisalmer", 70.92, 26.92, "Fort in the DESERT", "2013."),
      d("#d9a63a", "Jaipur", 75.78, 26.82, "Walled CITY (2019) and JANTAR MANTAR (2010)", "Two entries in one city."),
      d("#5f9e62", "Keoladeo", 77.5, 27.16, "The only NATURAL one, 1985", "Bharatpur.", true),
    ],
  },
  fair: {
    label: "Fairs",
    mark: "site",
    aravalli: true,
    key: [["Festival", "#e0762f"]],
    dots: [
      d("#e0762f", "Bikaner", 73.3, 28.02, "CAMEL festival, January", "Kolayat fair too."),
      d("#e0762f", "Jaisalmer", 70.92, 26.92, "MARU festival, February", "Desert festival."),
      d("#e0762f", "Barmer", 71.4, 25.75, "THAR festival, March", "March."),
      d("#e0762f", "Dungarpur", 73.95, 23.87, "BENESHWAR fair, February", "Kumbh of the tribals."),
      d("#e0762f", "Bharatpur", 77.45, 27.2, "BRIJ festival, March", "Krishna land.", true),
      d("#e0762f", "Jodhpur", 73.02, 26.27, "MARWAR festival, October", "Mand songs."),
      d("#e0762f", "Alwar", 76.6, 27.55, "MATSYA festival, November", "Matsya is its old name."),
      d("#e0762f", "Bundi", 75.55, 25.5, "KAJALI TEEJ, August", "Not Jaipur."),
      d("#e0762f", "Kota", 75.9, 25.1, "DUSSEHRA fair, October", "Chambal city."),
      d("#e0762f", "Jhalawar", 76.2, 24.55, "CHANDRABHAGA fair, November", "Jhalrapatan."),
      d("#e0762f", "Mount Abu", 72.72, 24.6, "SUMMER (May) and WINTER (December) festivals", "Sirohi."),
      d("#e0762f", "Pushkar", 74.55, 26.49, "Biggest camel FAIR, November", "Ajmer."),
      d("#e0762f", "Jaipur", 75.8, 26.9, "TEEJ (August) and GANGAUR (April)", "The capital."),
      d("#e0762f", "Kumbhalgarh", 73.58, 25.15, "Fort festival of 1 to 3 DECEMBER", "Rajsamand."),
    ],
  },
  rock: {
    label: "Rock sites",
    mark: "site",
    aravalli: true,
    key: [
      ["Old rock", "#d2503c"],
      ["Fossil", "#5f9e62"],
      ["Other", "#8a6fc0"],
    ],
    dots: [
      d("#d2503c", "Kishangarh", 74.86, 26.62, "NEPHELINE SYENITE, a rare rock", "Ajmer."),
      d("#d2503c", "Sendra", 74.25, 26.0, "GRANITE cut into strange shapes", "Beawar side, once Pali."),
      d("#d2503c", "Bar", 73.98, 26.18, "CONGLOMERATE, pebbles pressed long", "Beawar side, once Pali.", true),
      d("#d2503c", "Jodhpur", 73.02, 26.27, "TWO sites: Malani contact and WELDED TUFF", "At the foot of Mehrangarh."),
      d("#5f9e62", "Akal", 71.05, 26.83, "WOOD turned to STONE, 180 million years old", "Jaisalmer."),
      d("#8a6fc0", "Satur", 75.6, 25.48, "GREAT BOUNDARY FAULT", "Bundi."),
      d("#5f9e62", "Bhojunda", 74.6, 24.87, "STROMATOLITE park of CHITTORGARH", "Marks of algae."),
      d("#5f9e62", "Jhamar Kotra", 73.88, 24.5, "STROMATOLITE in rock phosphate", "Udaipur."),
      d("#8a6fc0", "Rajpura-Dariba", 74.13, 24.98, "GOSSAN, the rusty cap over zinc", "Rajsamand."),
      d("#8a6fc0", "Zawar", 73.68, 24.3, "World's OLDEST known zinc smelting", "Udaipur."),
      d("#8a6fc0", "Ramgarh", 76.62, 25.33, "Hole made by a METEORITE", "Baran."),
    ],
  },
};
const TITLE: Record<string, string> = {
  circuit: "Tourist circuits",
  holy: "Religious circuits",
  heritage: "World Heritage places",
  fair: "Fairs and festivals",
  rock: "Geo-heritage sites",
};
const GROUP: Record<string, string[]> = {};

/** Circuits, holy places, heritage, fairs and rock sites, each with a clue quiz. */
export default function TourMap({ props }: DiagramProps) {
  const first = (props?.view as string) ?? "circuit";
  return <PlaceMap title={TITLE[first]!} sets={Object.fromEntries((GROUP[first] ?? [first]).map((k) => [k, SETS[k]!]))} first={first} />;
}

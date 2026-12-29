import type { DiagramProps } from "./Frame";
import PlaceMap, { dot, type Dot, type PlaceSet } from "./PlaceMap";

const MILK = "#3f97d6";
const WORK = "#c9772f";
const BOTH = "#8a6fc0";
const CAMEL = "#d9a63a";
const d = (color: string, ...a: Parameters<typeof dot>): Dot => ({ ...dot(...a), color });
const all = (color: string, dots: Dot[]) => dots.map((x) => ({ ...x, color }));

const SETS: Record<string, PlaceSet> = {
  cattle: {
    label: "Cattle",
    mark: "site",
    aravalli: true,
    key: [
      ["Milk", MILK],
      ["Work", WORK],
      ["Milk and work", BOTH],
    ],
    dots: [
      d(MILK, "Rathi", 73.2, 28.4, "MILK cow of Bikaner", "Called the cow of the desert."),
      d(MILK, "Tharparkar", 71.2, 26.2, "MILK cow of the dry far west", "Barmer and Jaisalmer. White or light grey."),
      d(WORK, "Nagauri", 73.8, 27.2, "The FAST BULL", "Runs well with the plough."),
      d(BOTH, "Kankrej", 71.8, 24.95, "MILK and WORK, Sanchore side", "Barmer, Jalore."),
      d(MILK, "Gir", 74.6, 26.2, "MILK cow that came from GUJARAT", "Ajmer, Bhilwara."),
      d(WORK, "Mewati", 76.7, 27.5, "Heavy loads, ALWAR side", "Alwar, Bharatpur."),
      d(WORK, "Malvi", 76.2, 24.5, "Cattle of JHALAWAR", "Sold at the two Jhalrapatan fairs."),
    ],
  },
  sheep: {
    label: "Sheep",
    mark: "site",
    aravalli: true,
    dots: all("#4f9d8a", [
      dot("Chokla", 75.1, 27.7, "FINEST wool, Merino of India", "Shekhawati."),
      dot("Jaisalmeri", 70.9, 26.9, "MOST wool", "The desert sheep."),
      dot("Nali", 74.4, 29.3, "Long wool of the far NORTH", "Hanumangarh, Sri Ganganagar."),
      dot("Magra", 73.2, 28.0, "White wool of BIKANER, for carpets", "Bikaner side."),
      dot("Marwari", 72.9, 26.3, "Fights DISEASE well", "Jodhpur, Barmer, Pali."),
      dot("Malpura", 75.4, 26.2, "Named after a town of TONK", "Thick wool for blankets."),
      dot("Sonadi", 73.8, 24.3, "LONG EARS, in the south", "Udaipur, Dungarpur."),
    ]),
  },
  goats: {
    label: "Goat, camel",
    mark: "site",
    aravalli: true,
    key: [
      ["Goat", "#5f9e62"],
      ["Camel", CAMEL],
    ],
    dots: [
      d("#5f9e62", "Jakhrana", 76.3, 27.85, "MILK goat of ALWAR", "RAS 2013."),
      d("#5f9e62", "Sirohi goat", 72.9, 24.85, "MEAT goat of the south-west", "RAS 2013."),
      d("#5f9e62", "Barbari", 77.45, 26.95, "Goat of BHARATPUR and Dholpur", "Milk and meat.", true),
      d("#5f9e62", "Marwari goat", 72.6, 25.8, "Goat of the west, MILK and MEAT", "Jodhpur, Barmer. RAS 2013."),
      d(CAMEL, "Nachna", 71.7, 27.45, "Camel for RACES, the pretty one", "Jaisalmer."),
      d(CAMEL, "Gomath", 72.5, 27.05, "Camel for RIDING, PHALODI", "Jodhpur side."),
      d(CAMEL, "Bikaneri", 73.3, 28.1, "Camel for heavy LOADS", "Strong and big."),
    ],
  },
  centres: {
    label: "Research",
    mark: "site",
    aravalli: true,
    dots: all("#b0568f", [
      dot("CAZRI", 73.0, 26.27, "ARID ZONE research, 1959", "Jodhpur."),
      dot("Beechwal", 73.25, 28.25, "ARID FRUIT institute", "Bikaner. RAS 2016."),
      dot("Jorbeed", 73.5, 27.85, "CAMEL research", "Bikaner. RAS 2013 and 2023."),
      dot("Suratgarh", 73.9, 29.3, "CATTLE breeding farm of the centre", "Sri Ganganagar."),
      dot("Tabiji", 74.55, 26.4, "SEED SPICES", "Ajmer. RAS 2018."),
      dot("Sewar", 77.4, 27.15, "MUSTARD", "Bharatpur. RAS 2013.", true),
      dot("Avikanagar", 75.4, 26.2, "SHEEP and WOOL, 1962", "Tonk. Avi means sheep."),
      dot("Vallabhnagar", 74.0, 24.67, "BUFFALO", "Udaipur."),
    ]),
  },
  fruit: {
    label: "Fruit",
    mark: "site",
    aravalli: true,
    dots: all("#e0762f", [
      dot("Bassi", 76.05, 26.85, "POMEGRANATE", "Jaipur. RAS 2024."),
      dot("Sagra Bhojka", 71.1, 27.0, "DATE PALM", "Jaisalmer. RAS 2024."),
      dot("Devdawas", 75.7, 26.1, "GUAVA", "Tonk. RAS 2024."),
      dot("Khemri", 77.7, 26.7, "MANGO", "Dholpur. RAS 2024.", true),
      dot("Nanta", 75.8, 25.2, "CITRUS", "Kota."),
      dot("Jhalawar", 76.16, 24.55, "ORANGE", "Hadoti."),
      dot("Chittorgarh", 74.63, 24.85, "CUSTARD APPLE", "Mewar."),
    ]),
  },
  fairs: {
    label: "Fairs",
    mark: "site",
    aravalli: true,
    key: [
      ["Nagauri", WORK],
      ["Malvi", BOTH],
      ["Haryanvi", "#5f9e62"],
      ["Camel, desert cattle", CAMEL],
    ],
    dots: [
      d(CAMEL, "Pushkar", 74.5, 26.45, "CAMEL fair of KARTIK full moon", "Ajmer."),
      d(CAMEL, "Tilwara", 72.05, 25.85, "MALLINATH fair, on the Luni", "Tharparkar and Kankrej."),
      d(WORK, "Nagaur", 73.65, 27.35, "RAMDEV fair", "Nagauri breed."),
      d(WORK, "Parbatsar", 74.8, 27.0, "TEJAJI fair", "Nagauri breed."),
      d(WORK, "Merta", 73.95, 26.65, "BALDEV fair", "Nagauri breed.", true),
      d(BOTH, "Jhalrapatan", 76.17, 24.55, "CHANDRABHAGA and GOMTI SAGAR fairs", "Malvi breed."),
      d("#5f9e62", "Gogamedi", 74.95, 29.15, "Fair of the far NORTH, HANUMANGARH", "Haryanvi breed."),
      d("#5f9e62", "Bharatpur", 77.45, 27.22, "JASWANT fair", "Haryanvi breed.", true),
      d("#5f9e62", "Karauli", 77.0, 26.5, "MAHASHIVRATRI fair", "Haryanvi breed."),
    ],
  },
};
const GROUP: Record<string, string[]> = {
  cattle: ["cattle", "sheep", "goats"],
  sheep: ["sheep", "goats", "cattle"],
  goats: ["goats", "sheep", "cattle"],
  centres: ["centres", "fruit"],
  fruit: ["fruit", "centres"],
  fairs: ["fairs"],
};
const TITLE: Record<string, string> = { centres: "Farm centres", fruit: "Farm centres", fairs: "Cattle fairs" };

/** Breeds, research centres, fruit centres and cattle fairs, each with a clue quiz. */
export default function AgriMap({ props }: DiagramProps) {
  const first = (props?.view as string) ?? "cattle";
  return <PlaceMap title={TITLE[first] ?? "Breeds and their homes"} sets={Object.fromEntries(GROUP[first]!.map((k) => [k, SETS[k]!]))} first={first} />;
}

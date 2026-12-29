import type { DiagramProps } from "./Frame";
import PlaceMap, { dot, type Dot, type PlaceSet } from "./PlaceMap";

const MILK = "#3f97d6";
const WORK = "#c9772f";
const BOTH = "#8a6fc0";
const CAMEL = "#d9a63a";
const HORSE = "#c0649a";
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
      d(MILK, "Rathi", 73.2, 28.4, "MOST MILK, Kamdhenu of Rajasthan", "Bikaner, Jaisalmer, Sri Ganganagar."),
      d(MILK, "Tharparkar", 71.2, 26.2, "MILK cow of the dry far west", "First home Malani, Barmer."),
      d(WORK, "Nagauri", 73.8, 27.2, "The FAST BULL", "Runs well with the plough."),
      d(BOTH, "Kankrej", 71.4, 25.45, "MILK and WORK, from Gujarat", "Barmer, Jalore."),
      d(MILK, "Gir", 74.6, 26.2, "MILK cow that came from GUJARAT", "Ajmer, Bhilwara, Chittorgarh."),
      d(MILK, "Sanchori", 72.2, 24.9, "DAIRY cow of JALORE and Sirohi", "Named after Sanchore."),
      d(WORK, "Haryanvi", 75.2, 28.1, "Came from the state north of SHEKHAWATI", "Sikar, Jhunjhunu."),
      d(WORK, "Mewati", 76.7, 27.5, "Heavy loads, ALWAR side", "Alwar, Bharatpur."),
      d(WORK, "Malvi", 76.2, 24.5, "Cattle of JHALAWAR", "Sold at the two Jhalrapatan fairs."),
    ],
  },
  buffalo: {
    label: "Buffalo",
    mark: "site",
    aravalli: true,
    dots: all("#6f7f93", [
      dot("Murrah", 76.5, 27.3, "MOST COMMON, MOST MILK", "Also called Khundi. East of the state."),
      dot("Bhadawari", 77.6, 26.75, "HIGHEST FAT in milk", "Came from Uttar Pradesh.", true),
      dot("Surti", 73.6, 24.4, "Buffalo of UDAIPUR, from Gujarat", "Also Jalore, Sirohi."),
      dot("Jafarabadi", 71.6, 25.4, "Big buffalo of the SOUTH-WEST, BARMER side", "Came from Gujarat."),
      dot("Mehsana", 72.3, 24.85, "Named after a town of north GUJARAT", "South-west of the state."),
    ]),
  },
  sheep: {
    label: "Sheep",
    mark: "site",
    aravalli: true,
    dots: all("#4f9d8a", [
      dot("Chokla", 75.1, 27.7, "BEST wool, Merino of India", "Shekhawati, Bikaner."),
      dot("Jaisalmeri", 70.9, 26.9, "MOST wool", "The desert sheep."),
      dot("Nali", 74.4, 29.3, "GHAGGAR area, far NORTH", "Hanumangarh, Sri Ganganagar."),
      dot("Magra", 73.2, 28.0, "Also called BIKANERI CHOKLA", "Bikaner side."),
      dot("Pugal", 72.8, 28.55, "Named after a tehsil of BIKANER", "Bikaner."),
      dot("Marwari", 72.9, 26.3, "MOST COMMON sheep, fights DISEASE", "Jodhpur, Barmer, Pali."),
      dot("Malpuri", 75.4, 26.2, "Thick wool for CARPETS, TONK", "Also Jaipur."),
      dot("Sonadi", 73.8, 24.3, "LONG EARS, in the south", "Udaipur, Dungarpur."),
    ]),
  },
  goats: {
    label: "Goat, camel, horse",
    short: "Goat, camel",
    mark: "site",
    aravalli: true,
    key: [
      ["Goat", "#5f9e62"],
      ["Camel", CAMEL],
      ["Horse", HORSE],
    ],
    dots: [
      d("#5f9e62", "Jakhrana", 76.3, 27.85, "Goat with MOST MILK, ALWAR", "RAS 2013."),
      d("#5f9e62", "Sirohi goat", 72.9, 24.85, "MEAT goat of the south-west", "RAS 2013."),
      d("#5f9e62", "Barbari", 77.45, 26.95, "Most BEAUTIFUL goat, east side", "Bharatpur, Dholpur.", true),
      d("#5f9e62", "Marwari goat", 73.3, 26.0, "Goat of the west, also called LOHI", "Jodhpur, Pali, Jalore. Meat. RAS 2013."),
      d("#5f9e62", "Shekhawati", 75.2, 27.9, "Goat with NO HORNS, made by CAZRI", "Sikar, Jhunjhunu."),
      d("#5f9e62", "Parbatsari", 74.6, 26.7, "RICH MILK goat of NAGAUR, Ajmer, Tonk", "Named after Parbatsar."),
      d("#5f9e62", "Jamnapari", 75.9, 25.1, "Goat of HADOTI", "Meat and milk."),
      d(HORSE, "Malani", 71.9, 25.6, "The BEST HORSE", "Gudamalani and Siwana."),
      d(HORSE, "Kathiawari", 71.6, 24.95, "HORSE with a head like an ARABIAN", "Barmer, Jalore."),
      d(CAMEL, "Nachna", 71.7, 27.45, "Camel of BEAUTY and SPEED", "Jaisalmer."),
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
      dot("Beechwal", 73.25, 28.25, "ARID FRUIT institute, 1993", "Bikaner. RAS 2016."),
      dot("Jorbeed", 73.5, 27.85, "CAMEL research, 1984", "Bikaner. RAS 2013 and 2023."),
      dot("Suratgarh", 73.9, 29.3, "CATTLE breeding farm of the centre", "Sri Ganganagar."),
      dot("Tabiji", 74.55, 26.4, "SEED SPICES, 2000", "Ajmer, also written Doomara. RAS 2018."),
      dot("Sewar", 77.4, 27.15, "MUSTARD, 1993", "Bharatpur. RAS 2013.", true),
      dot("Avikanagar", 75.4, 26.2, "SHEEP and WOOL, 1962", "Tonk. Avi means sheep."),
      dot("Vallabhnagar", 74.0, 24.67, "BUFFALO, and JOWAR", "Udaipur."),
      dot("Durgapura", 75.8, 26.85, "RARI, main STATE institute, 1943", "Jaipur."),
      dot("Banswara", 74.4, 23.55, "State centre for MAIZE and RICE", "Mahi seeds come from here."),
    ]),
  },
  fruit: {
    label: "Excellence",
    mark: "site",
    aravalli: true,
    dots: all("#e0762f", [
      dot("Bassi", 76.05, 26.85, "POMEGRANATE", "Jaipur. RAS 2024."),
      dot("Sagra Bhojka", 71.1, 27.0, "DATE PALM", "Jaisalmer. RAS 2024."),
      dot("Devdawas", 75.7, 26.1, "GUAVA, near TONK", "RAS 2024. Tonk also has a honey bee centre."),
      dot("Khemri", 77.7, 26.7, "MANGO", "Dholpur. RAS 2024.", true),
      dot("Nanta", 75.8, 25.2, "CITRUS", "Kota."),
      dot("Sirohi", 72.9, 24.9, "FIG", "South-west."),
      dot("Baran", 76.6, 25.1, "GARLIC", "Also its Panch Gaurav crop."),
      dot("Bundi", 75.55, 25.5, "VEGETABLES", "Hadoti.", true),
      dot("Sawai Madhopur", 76.4, 26.0, "FLOWERS", "Also a second guava centre."),
      dot("Jodhpur", 73.0, 26.27, "BAJRA", "Marwar."),
      dot("Banswara", 74.4, 23.55, "MAIZE", "New, Budget 2025-26."),
      dot("Bharatpur", 77.4, 27.2, "HONEY BEE, the new one", "Budget 2025-26. The old one is at Tonk.", true),
      dot("Jhalawar", 76.16, 24.55, "ORANGE", "Hadoti."),
      dot("Chittorgarh", 74.63, 24.85, "CUSTARD APPLE", "Mewar."),
    ]),
  },
  farms: {
    label: "Breeding",
    mark: "site",
    aravalli: true,
    dots: all("#8a6fc0", [
      dot("Jorbeed", 73.4, 27.95, "CAMEL", "Bikaner."),
      dot("Avikanagar", 75.45, 26.3, "SHEEP and WOOL institute", "Tonk."),
      dot("Fatehpur", 74.95, 28.0, "SHEEP BREEDING", "Sikar."),
      dot("Ramsar", 74.8, 26.05, "GOAT", "Ajmer.", true),
      dot("Vallabhnagar", 74.0, 24.67, "BUFFALO RESEARCH", "Udaipur."),
      dot("Dag", 75.85, 23.95, "BUFFALO BREEDING, far south-east", "Jhalawar."),
      dot("Kumher", 77.35, 27.3, "BUFFALO BREEDING, east", "Deeg.", true),
      dot("Suratgarh", 73.9, 29.3, "CATTLE", "Sri Ganganagar."),
      dot("Chandan", 71.3, 26.95, "BULL MOTHER farm", "Jaisalmer."),
      dot("Keru", 72.9, 26.35, "HORSE", "Jodhpur."),
      dot("Alwar", 76.6, 27.55, "PIG", "Alwar."),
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
      ["Tharparkar, Kankrej", CAMEL],
      ["Gir", MILK],
    ],
    dots: [
      d(MILK, "Pushkar", 74.5, 26.45, "KARTIK fair, GIR breed", "Ajmer. Famous for camels too."),
      d(CAMEL, "Tilwara", 72.05, 25.85, "MALLINATH fair, on the Luni", "Tharparkar and Kankrej."),
      d(WORK, "Manasar", 73.65, 27.35, "RAMDEV fair", "Nagaur. Nagauri breed."),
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
  cattle: ["cattle", "buffalo"],
  sheep: ["sheep", "goats"],
  goats: ["goats", "sheep"],
  centres: ["centres", "fruit"],
  fruit: ["fruit", "centres"],
  farms: ["farms"],
  fairs: ["fairs"],
};
const TITLE: Record<string, string> = { centres: "Farm centres", fruit: "Farm centres", farms: "Breeding centres", fairs: "Cattle fairs" };

/** Breeds, research centres, fruit centres and cattle fairs, each with a clue quiz. */
export default function AgriMap({ props }: DiagramProps) {
  const first = (props?.view as string) ?? "cattle";
  return <PlaceMap title={TITLE[first] ?? "Breeds and their homes"} sets={Object.fromEntries(GROUP[first]!.map((k) => [k, SETS[k]!]))} first={first} />;
}

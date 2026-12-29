import type { DiagramProps } from "./Frame";
import PlaceMap, { dot, type Dot, type PlaceSet } from "./PlaceMap";

const d = (color: string, ...a: Parameters<typeof dot>): Dot => ({ ...dot(...a), color });
const CLOTH = "#3f97d6";
const SWEET = "#d9a63a";
const GREY = "#8a8f98";
const WHITE = "#e9dcc0";
const METAL = "#c9772f";
const CHEM = "#4f9d8a";
const OIL = "#b0568f";
const ZONE = "#8a6fc0";
const FOOD = "#5f9e62";
const CRAFT = "#e0762f";

const SETS: Record<string, PlaceSet> = {
  textile: {
    label: "Cloth, sugar",
    mark: "site",
    aravalli: true,
    key: [
      ["Cloth", CLOTH],
      ["Sugar", SWEET],
    ],
    dots: [
      d(CLOTH, "Beawar", 74.32, 26.1, "FIRST cotton mill, 1889", "Krishna Mill."),
      d(CLOTH, "Bhilwara", 74.64, 25.4, "MANCHESTER of Rajasthan", "Suiting cloth and yarn."),
      d(CLOTH, "Pali", 73.32, 25.65, "UMAID Mill", "Dyeing and printing."),
      d(CLOTH, "Balotra", 72.24, 25.83, "Dyeing town on the LUNI", "Printing too."),
      d(CLOTH, "Bikaner", 73.3, 28.02, "WOOL", "Carpet wool."),
      d(CLOTH, "Jaipur", 75.8, 26.9, "READY CLOTHES for export", "Sanganer and Bagru prints."),
      d(SWEET, "Bhopalsagar", 74.27, 24.78, "FIRST sugar mill, 1932", "Chittorgarh district."),
      d(SWEET, "Sri Ganganagar", 73.88, 29.55, "Sugar from BEET, state owned", "RAS 2023."),
      d(SWEET, "Keshoraipatan", 75.94, 25.3, "COOPERATIVE sugar mill", "Bundi district."),
    ],
  },
  cement: {
    label: "Cement",
    mark: "site",
    aravalli: true,
    key: [
      ["Grey cement", GREY],
      ["White cement", WHITE],
    ],
    dots: [
      d(GREY, "Lakheri", 76.17, 25.67, "FIRST cement plant", "Bundi."),
      d(GREY, "Chittorgarh", 74.63, 24.95, "BIGGEST cement area", "Many plants on limestone."),
      d(GREY, "Nimbahera", 74.68, 24.55, "South of the biggest cement city", "Chittorgarh district."),
      d(GREY, "Beawar", 74.32, 26.1, "Cement town that also had the first COTTON mill", "Large plants."),
      d(WHITE, "Gotan", 73.75, 26.7, "WHITE cement of NAGAUR", "RAS 2021."),
      d(WHITE, "Kharia Khangar", 73.45, 26.4, "WHITE cement of JODHPUR", "Jodhpur district.", true),
    ],
  },
  metal: {
    label: "Metal, chemical",
    short: "Metal",
    mark: "site",
    aravalli: true,
    key: [
      ["Metal", METAL],
      ["Chemical, salt, glass", CHEM],
      ["Oil", OIL],
    ],
    dots: [
      d(METAL, "Debari", 73.85, 24.55, "ZINC of UDAIPUR", "RAS 2021."),
      d(METAL, "Chanderiya", 74.66, 24.97, "LEAD and ZINC of CHITTORGARH", "Large smelter."),
      d(METAL, "Khetri", 75.79, 28.0, "COPPER", "Jhunjhunu."),
      d(CHEM, "Kota", 75.85, 25.18, "CHEMICAL city on the Chambal", "Gadepan nearby makes fertiliser."),
      d(CHEM, "Sambhar", 75.1, 26.9, "SALT", "Largest salt lake."),
      d(CHEM, "Didwana", 74.57, 27.4, "SODIUM SULPHATE", "From a salt lake."),
      d(CHEM, "Dholpur", 77.85, 26.7, "GLASS of the far EAST", "Good sand nearby.", true),
      d(OIL, "Pachpadra", 72.25, 25.92, "REFINERY, started in 2026", "HPCL 74%, state 26%."),
    ],
  },
  parks: {
    label: "Zones",
    mark: "site",
    aravalli: true,
    key: [
      ["Zone", ZONE],
      ["Agro food park", FOOD],
    ],
    dots: [
      d(ZONE, "Neemrana", 76.3, 28.05, "JAPANESE zone", "First zone in India for one country.", true),
      d(ZONE, "Ghiloth", 76.5, 27.8, "KOREAN zone", "Glass and ceramic too."),
      d(ZONE, "Sitapura", 75.88, 26.72, "GEMS export zone", "Jaipur."),
      d(ZONE, "Mahindra City", 75.55, 26.85, "IT zone near JAIPUR", "Mahindra 74%, RIICO 26%.", true),
      d(ZONE, "Boranada", 72.9, 26.25, "HANDICRAFT zone of JODHPUR", "It has an agro food park too.", true),
      d(ZONE, "Rohat", 73.15, 25.95, "New industrial city in PALI", "On the Delhi-Mumbai corridor."),
      d(FOOD, "Kota", 75.85, 25.18, "Agro food park in HADOTI", "K of K-J-A-G."),
      d(FOOD, "Alwar", 76.6, 27.45, "Agro food park in the NORTH-EAST", "A of K-J-A-G."),
      d(FOOD, "Sri Ganganagar", 73.88, 29.55, "Agro food park in the CANAL area", "G of K-J-A-G."),
    ],
  },
  crafts: {
    label: "Crafts",
    mark: "site",
    aravalli: true,
    dots: [
      d(CRAFT, "Jaipur", 75.82, 27.0, "BLUE POTTERY", "GI tag."),
      d(CRAFT, "Sanganer", 75.82, 26.7, "Print on WHITE cloth, south of the capital", "GI tag."),
      d(CRAFT, "Bagru", 75.5, 26.8, "Print with NATURAL colours, west of the capital", "GI tag.", true),
      d(CRAFT, "Kota", 75.85, 25.18, "DORIA sari", "Light cloth with small squares."),
      d(CRAFT, "Molela", 73.6, 25.05, "CLAY tiles of gods", "Rajsamand.", true),
      d(CRAFT, "Nathdwara", 73.85, 24.9, "PICHWAI painting", "Cloth behind the god."),
      d(CRAFT, "Udaipur", 73.7, 24.55, "KOFTGARI, gold wire on steel", "Swords and boxes.", true),
      d(CRAFT, "Pratapgarh", 74.75, 24.05, "THEWA, gold on glass", "GI tag."),
      d(CRAFT, "Bikaner", 73.3, 28.02, "USTA, gold on camel skin", "And bhujia."),
      d(CRAFT, "Pokaran", 71.92, 26.92, "POTTERY of the far west", "GI tag."),
      d(CRAFT, "Jodhpur", 73.02, 26.27, "MOJARI shoes, GI tag in July 2026", "And bandhej cloth."),
    ],
  },
};
const FIRST3 = ["textile", "cement", "metal"];
const TITLE: Record<string, string> = { parks: "Zones and parks", crafts: "Craft towns" };

/** Factory towns, zones and craft towns, each with a clue quiz. */
export default function FactoryMap({ props }: DiagramProps) {
  const first = (props?.view as string) ?? "textile";
  const group = FIRST3.includes(first) ? [first, ...FIRST3.filter((k) => k !== first)] : [first];
  return <PlaceMap title={TITLE[first] ?? "Factory towns"} sets={Object.fromEntries(group.map((k) => [k, SETS[k]!]))} first={first} />;
}

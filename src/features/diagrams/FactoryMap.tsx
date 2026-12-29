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
      d(CLOTH, "Pali", 73.32, 25.65, "UMAID Mills, 1939, the LARGEST", "Dyeing and printing too."),
      d(CLOTH, "Kishangarh", 74.86, 26.6, "ADITYA Mill, also the biggest MARBLE market", "Ajmer district."),
      d(CLOTH, "Hanumangarh", 74.3, 29.58, "COOPERATIVE spinning mill of the north", "Set up in 1978."),
      d(SWEET, "Udaipur", 73.7, 24.55, "NEWEST of the four sugar mills, 1976", "Far south."),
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
      d(GREY, "Pindwara", 73.05, 24.79, "BINANI cement, SIROHI district", "On the way to Mount Abu."),
      d(GREY, "Modak", 75.97, 24.65, "MANGALAM cement, south of KOTA", "Hadoti."),
      d(WHITE, "Mangrol", 74.75, 24.72, "WHITE cement of CHITTORGARH", "J.K. company."),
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
  stone: {
    label: "Glass, salt, stone",
    mark: "site",
    aravalli: true,
    key: [
      ["Glass", CHEM],
      ["Salt", CLOTH],
      ["Stone", GREY],
    ],
    dots: [
      d(CHEM, "Bhiwadi", 76.85, 28.2, "SAINT-GOBAIN glass, help of FRANCE", "Near Delhi.", true),
      d(CHEM, "Kota", 75.85, 25.18, "SAMCOR glass, help of KOREA", "On the Chambal."),
      d(CHEM, "Dholpur", 77.85, 26.7, "HIGH-TECH PRECISION glass", "Far east.", true),
      d(CLOTH, "Sambhar", 75.1, 26.9, "The MOST salt", "Centre 60%, state 40%."),
      d(CLOTH, "Didwana", 74.57, 27.4, "The WORST salt", "Too much sodium sulphate."),
      d(CLOTH, "Pachpadra", 72.25, 25.92, "The BEST salt", "Balotra."),
      d(GREY, "Rajsamand", 73.88, 25.07, "The MOST marble", "Rajasthan is first in India."),
      d(GREY, "Kishangarh", 74.86, 26.6, "Biggest marble MARKET", "Ajmer."),
      d(GREY, "Makrana", 74.72, 27.04, "World famous WHITE marble", "Used in the Taj Mahal."),
      d(GREY, "Jalore", 72.62, 25.35, "GRANITE city", "South-west."),
      d(GREY, "Bhilwara", 74.64, 25.4, "MICA city", "Mica bricks too."),
    ],
  },
  units: {
    label: "Big units",
    mark: "site",
    aravalli: true,
    key: [
      ["Government began it", METAL],
      ["Other big unit", CHEM],
    ],
    dots: [
      d(METAL, "Khetri", 75.79, 28.0, "HINDUSTAN COPPER, 1967", "Jhunjhunu side."),
      d(METAL, "Debari", 73.85, 24.55, "HINDUSTAN ZINC, 1966", "Sold to Vedanta in 2002, so private now."),
      d(METAL, "Ajmer", 74.64, 26.45, "HMT, machine tools", "Centre of the state."),
      d(METAL, "Jaipur", 75.8, 26.9, "HINDUSTAN SALT office and drugs unit", "Ball bearings too."),
      d(METAL, "Kota", 75.85, 25.18, "INSTRUMENTATION LIMITED, 1964", "The industrial city."),
      d(CHEM, "Bharatpur", 77.49, 27.22, "Railway WAGONS, CIMMCO, 1957", "Far east.", true),
      d(CHEM, "Gadepan", 76.2, 25.15, "UREA, Chambal Fertilisers", "Kota district."),
      d(CHEM, "Didwana", 74.57, 27.4, "State CHEMICAL WORKS, 1964", "Sodium sulphate."),
      d(CHEM, "Dungarpur", 73.72, 23.84, "FLUORSPAR plant", "Used in steel making."),
    ],
  },
  corridor: {
    label: "Corridor",
    mark: "site",
    aravalli: true,
    lines: [
      [
        [
          [76.62, 28.2],
          [75.57, 27.36],
          [75.24, 26.87],
          [74.64, 26.45],
          [74.32, 26.1],
          [73.61, 25.73],
          [72.95, 24.8],
          [72.45, 24.2],
        ],
        "#d2503c",
      ],
    ],
    key: [
      ["Freight line (rough)", "#d2503c"],
      ["First phase", ZONE],
      ["Later", GREY],
    ],
    dots: [
      d(ZONE, "Neemrana", 76.45, 28.05, "First phase, 165 sq km, near DELHI", "Khushkhera-Bhiwadi-Neemrana."),
      d(ZONE, "Jodhpur-Pali", 73.15, 25.95, "First phase, 154 sq km, in the WEST", "Jodhpur-Pali-Marwar.", true),
      d(GREY, "Ajmer-Kishangarh", 74.75, 26.52, "Investment REGION in the middle", "One of the two regions."),
      d(GREY, "Jaipur-Dausa", 76.05, 26.9, "Industrial AREA around the CAPITAL", "One of the three areas."),
      d(GREY, "Rajsamand-Bhilwara", 74.25, 25.25, "Industrial AREA of marble and cloth", "One of the three areas."),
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
      d(ZONE, "Rupangarh", 74.87, 26.8, "MEGA food park of the CENTRE, 2018", "Ajmer."),
      d(FOOD, "Mathania", 73.0, 26.53, "SPICE park of JODHPUR", "Known for red chilli."),
      d(FOOD, "Ramganj Mandi", 75.94, 24.65, "SPICE park of KOTA", "Known for coriander."),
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
const GROUP: Record<string, string[]> = { stone: ["stone", "cement"] };
const TITLE: Record<string, string> = { units: "Who makes what", corridor: "Delhi-Mumbai corridor", parks: "Zones and parks", crafts: "Craft towns" };

/** Factory towns, zones and craft towns, each with a clue quiz. */
export default function FactoryMap({ props }: DiagramProps) {
  const first = (props?.view as string) ?? "textile";
  const group = FIRST3.includes(first) ? [first, ...FIRST3.filter((k) => k !== first)] : (GROUP[first] ?? [first]);
  return <PlaceMap title={TITLE[first] ?? "Factory towns"} sets={Object.fromEntries(group.map((k) => [k, SETS[k]!]))} first={first} />;
}

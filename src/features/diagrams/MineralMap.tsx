import type { Pt } from "@/content/geo/rivers";
import type { DiagramProps } from "./Frame";
import PlaceMap, { dot, type Dot, type PlaceSet } from "./PlaceMap";

const CU = "#c8763a";
const FE = "#8c2f2f";
const ZN = "#4a63b8";
const W = "#7b7f88";
const MN = "#9a4a9c";
const AU = "#e0b020";
const GEM = "#2f9e68";
const CLAY = "#b07f4a";
const OIL = "#e0b020";
const GAS = "#3f97d6";
const COAL = "#8a5f3a";
const RED = "#c5533f";
const d = (color: string, ...a: Parameters<typeof dot>): Dot => ({ ...dot(...a), color });

const BASINS: [Pt[], string][] = [
  [
    [
      [70.95, 24.75],
      [72.6, 24.7],
      [72.6, 26.35],
      [71.3, 26.5],
      [70.3, 25.8],
      [70.95, 24.75],
    ],
    "#d9822b",
  ],
  [
    [
      [69.7, 26.65],
      [71.7, 26.65],
      [72.0, 27.6],
      [70.9, 28.1],
      [69.7, 27.6],
      [69.7, 26.65],
    ],
    "#7a5bc0",
  ],
  [
    [
      [72.5, 27.3],
      [74.6, 26.5],
      [75.1, 28.3],
      [74.2, 29.8],
      [73.0, 29.3],
      [72.5, 27.3],
    ],
    "#2f9e68",
  ],
  [
    [
      [74.6, 24.7],
      [76.3, 24.1],
      [77.2, 24.7],
      [77.0, 25.6],
      [75.4, 26.0],
      [74.5, 25.5],
      [74.6, 24.7],
    ],
    "#c2477f",
  ],
];

const SETS: Record<string, PlaceSet> = {
  metal: {
    label: "Metals",
    mark: "site",
    aravalli: true,
    key: [
      ["Copper", CU],
      ["Iron", FE],
      ["Lead-zinc", ZN],
      ["Tungsten", W],
      ["Manganese", MN],
      ["Gold", AU],
    ],
    dots: [
      d(CU, "Khetri", 75.79, 28.0, "Main COPPER belt, worked by HCL", "Jhunjhunu. Kolihan is next to it."),
      d(CU, "Bidasar", 74.3, 27.75, "COPPER of CHURU", "The copper place of the desert side.", true),
      d(CU, "Kho-Dariba", 76.4, 27.2, "COPPER of ALWAR", "Do not mix it with Rajpura-Dariba."),
      d(CU, "Basantgarh", 72.95, 24.85, "COPPER of SIROHI", "At the south-west end.", true),
      d(FE, "Dabla", 75.65, 27.6, "IRON of SIKAR", "In the Shekhawati hills.", true),
      d(FE, "Morija-Banola", 75.8, 27.15, "IRON of JAIPUR", "The first name to learn for iron.", true),
      d(FE, "Neemla-Raisela", 76.45, 26.9, "IRON of DAUSA", "Asked in RAS 2013."),
      d(FE, "Liloti", 77.05, 26.5, "IRON of KARAULI", "Dedrauli is there too."),
      d(FE, "Nathra ki Pal", 73.85, 24.08, "IRON of UDAIPUR", "Thur-Hunder is there too.", true),
      d(ZN, "Rampura-Agucha", 74.73, 25.83, "LARGEST lead-zinc mine of India", "Bhilwara."),
      d(ZN, "Rajpura-Dariba", 74.13, 24.95, "LEAD-ZINC of RAJSAMAND", "Sindesar Khurd is next to it.", true),
      d(ZN, "Zawar", 73.7, 24.35, "OLDEST zinc mine", "Udaipur.", true),
      d(ZN, "Chanderiya", 74.65, 24.92, "Lead-zinc SMELTER of CHITTORGARH", "Silver is recovered here."),
      d(W, "Degana", 74.32, 26.9, "TUNGSTEN of NAGAUR", "Rewat hill. Closed now.", true),
      d(W, "Balda", 72.75, 24.5, "TUNGSTEN of SIROHI", "Closed now.", true),
      d(MN, "Lilwani", 74.5, 23.65, "MANGANESE of BANSWARA", "With Kalakhunta, Talwara and Timmamori."),
      d(AU, "Bhukia", 74.25, 23.42, "GOLD of BANSWARA", "Anandpura-Bhukia and Jagpura-Bhukia.", true),
    ],
  },
  stone: {
    label: "Stones",
    mark: "site",
    aravalli: true,
    dots: [
      d("#f2f2ee", "Makrana", 74.72, 27.04, "WHITE marble of the Taj Mahal", "Didwana-Kuchaman. Most famous."),
      d("#e58aa8", "Babarmal", 73.85, 24.45, "PINK marble", "Udaipur."),
      d(GEM, "Rishabhdev", 73.7, 24.07, "GREEN marble", "Udaipur.", true),
      d("#5a5f69", "Bhainslana", 76.05, 27.6, "BLACK marble", "Jaipur side."),
      d(AU, "Jaisalmer", 70.91, 26.92, "YELLOW marble", "Golden fort, golden stone."),
      d("#d9b48a", "Jodhpur", 73.02, 26.28, "ALMOND marble", "Also sandstone."),
      d(MN, "Khandra", 73.3, 25.5, "SATRANGI marble, seven colours", "Pali.", true),
      d(ZN, "Rajsamand", 73.88, 25.07, "MOST marble is produced here", "Most, but Makrana is more famous."),
      d(W, "Jalore", 72.62, 25.35, "GRANITE city", "Barmer, Sirohi and Pali also have it.", true),
      d(GAS, "Ramganj Mandi", 75.94, 24.65, "KOTA STONE quarries", "Kota. It is a limestone."),
      d(RED, "Dholpur", 77.89, 26.7, "RED STONE of the far east", "Sandstone, also in Karauli.", true),
      d(CU, "Bansi Pahadpur", 77.25, 27.05, "Temple SANDSTONE of BHARATPUR", "Pink-red.", true),
      d("#8d99aa", "Alwar", 76.6, 27.56, "SLATE", "Used for roofs and writing boards."),
    ],
  },
  industry: {
    label: "Industry",
    mark: "site",
    aravalli: true,
    key: [
      ["Limestone", W],
      ["Gypsum", GAS],
      ["Rock phosphate", GEM],
      ["Other", CU],
    ],
    dots: [
      d(W, "Sanu", 70.6, 27.2, "STEEL-grade limestone", "Jaisalmer."),
      d(W, "Gotan", 73.73, 26.66, "CHEMICAL-grade limestone", "Nagaur. Bilara (Jodhpur) is the other name."),
      d(W, "Nimbahera", 74.68, 24.62, "CEMENT limestone of CHITTORGARH", "Many cement plants."),
      d(W, "Lakheri", 76.17, 25.67, "CEMENT limestone of BUNDI", "One of India's oldest cement plants."),
      d(GAS, "Jamsar", 73.4, 28.25, "GYPSUM of BIKANER", "Lunkaransar is there too."),
      d(GAS, "Goth Manglod", 74.1, 27.2, "GYPSUM of NAGAUR", "Asked in RAS 2013."),
      d(GEM, "Jhamar Kotra", 73.87, 24.47, "ROCK PHOSPHATE of UDAIPUR, the main mine", "Used for fertiliser.", true),
      d(GEM, "Birmaniya", 71.1, 26.4, "ROCK PHOSPHATE of JAISALMER", "Lathi and Fatehgarh too."),
      d(GEM, "Sallopat", 74.15, 23.2, "ROCK PHOSPHATE of BANSWARA", "Asked in RAS 2026.", true),
      d(CU, "Saladipura", 75.5, 27.6, "PYRITE", "Sikar. Gives sulphuric acid."),
      d(CU, "Bhilwara", 74.63, 25.35, "MICA city", "Danta, Bhunas and Tunka."),
      d(CU, "Kherwara", 73.58, 24.0, "ASBESTOS", "Udaipur. Asked in RAS 2021.", true),
      d(CU, "Mando ki Pal", 73.82, 23.75, "FLUORITE", "Dungarpur."),
      d(CU, "Badodiya", 75.6, 25.35, "SILICA SAND for glass", "Bundi."),
    ],
  },
  gems: {
    label: "Gems + clays",
    short: "Gems",
    mark: "site",
    aravalli: true,
    key: [
      ["Gem", GEM],
      ["Clay", CLAY],
      ["Uranium", RED],
      ["Special", ZN],
    ],
    dots: [
      d(GEM, "Rajmahal", 75.45, 25.9, "GARNET of TONK", "The main garnet place."),
      d(GEM, "Sarwar", 75.02, 26.07, "GARNET of AJMER", "With Janakpura. RAS 2016."),
      d(GEM, "Kalaguman", 73.9, 25.2, "EMERALD of RAJSAMAND", "Devgarh is there too.", true),
      d(GEM, "Bubani", 74.75, 26.52, "EMERALD of AJMER", "At the north end of the emerald belt.", true),
      d(ZN, "Belka Pahar", 72.85, 24.65, "WOLLASTONITE", "Sirohi.", true),
      d(ZN, "Satipura", 74.15, 29.4, "POTASH", "Hanumangarh. Not mined yet."),
      d(ZN, "Siwana", 72.42, 25.65, "Search for RARE EARTHS", "Balotra. Not mined yet."),
      d(CLAY, "Kolayat", 72.95, 27.83, "FIRE CLAY", "Bikaner is also 1st in ball clay and china clay."),
      d(CLAY, "Barmer", 71.4, 25.75, "MULTANI MITTI and BENTONITE", "Bentonite is used as drilling mud.", true),
      d(RED, "Rohil", 75.5, 27.6, "URANIUM of SIKAR", "Near Khandela."),
      d(RED, "Umra", 73.75, 24.5, "URANIUM of UDAIPUR", "South of the city.", true),
    ],
  },
  energy: {
    label: "Oil, gas, coal",
    short: "Energy",
    mark: "site",
    aravalli: true,
    lines: BASINS,
    key: [
      ["Oil", OIL],
      ["Gas", GAS],
      ["Lignite", COAL],
      ["Refinery", RED],
      ["Barmer-Sanchore basin", "#d9822b"],
      ["Jaisalmer basin", "#7a5bc0"],
      ["Bikaner-Nagaur basin", "#2f9e68"],
      ["Vindhyan basin", "#c2477f"],
    ],
    dots: [
      d(OIL, "Mangala", 71.43, 26.05, "FIRST oil field, started 2009", "Barmer-Sanchore basin."),
      d(OIL, "Aishwarya", 71.2, 25.85, "Oil field of Barmer, south of the first one", "Bhagyam is close by.", true),
      d(GAS, "Guda Malani", 71.7, 25.2, "MOST gas: the Raageshwari field", "Barmer side."),
      d(RED, "Pachpadra", 72.27, 25.92, "The REFINERY", "Balotra. HPCL 74 : state 26."),
      d(COAL, "Kapurdi", 71.55, 25.6, "LIGNITE of BARMER", "Jalipa, Giral and Bhadresh too."),
      d(OIL, "Baghewala", 71.6, 27.75, "HEAVY OIL of JAISALMER, the B of BSTC", "Baghewala, Sadhewala, Tanot, Chinnewala."),
      d(GAS, "Tanot", 70.35, 27.8, "GAS near the border temple", "The T of BSTC.", true),
      d(GAS, "Manihari Tibba", 70.65, 27.0, "FIRST gas site by the book", "Jaisalmer."),
      d(COAL, "Palana", 73.27, 27.85, "LIGNITE of BIKANER", "Barsingsar and Gurha too. Not gypsum!"),
      d(COAL, "Matasukh", 74.05, 27.15, "LIGNITE of NAGAUR", "With Kasnau. Merta is further south."),
    ],
  },
};
/** Minerals of Rajasthan by group, each view with a clue quiz. */
export default function MineralMap({ props }: DiagramProps) {
  return <PlaceMap title="Mineral map" sets={SETS} first={(props?.view as string) ?? "metal"} />;
}

// Soils of Rajasthan on the old district borders. `districts` = main soil there, `also` = found there too.
export type SoilView = "general" | "agri" | "usda" | "problems";
export interface SoilZone {
  name: string;
  color: string;
  note: string;
  districts: string[];
  also?: string[];
}
export interface SoilSystem {
  label: string;
  short: string;
  zones: SoilZone[];
  /** heading, quiz question before the district name, and text for a district in no group */
  title: string;
  ask: string;
  none?: string;
  /** one more line for a district */
  facts?: Record<string, string>;
  /** the quiz asks for the fact of a district, not for its group */
  askFacts?: boolean;
  /** districts too mixed for a fair quiz */
  skip?: string[];
}

const SAND = "#e0b65a";
const BROWN = "#b07f4a";
const SALT = "#b9c6dc";
const GREEN = "#5f9e62";
const BLACK = "#4c4f5a";
const RED = "#c5533f";
const YELLOW = "#d98a3a";
const HADOTI = ["Kota", "Bundi", "Baran", "Jhalawar"];
const EAST = ["Alwar", "Bharatpur", "Karauli", "Dhaulpur", "Dausa"];

export const SOILS: Record<SoilView, SoilSystem> = {
  general: {
    title: "Soils of Rajasthan",
    ask: "Soil of",
    label: "8 soils",
    short: "General",
    zones: [
      {
        name: "Sandy",
        color: SAND,
        note: "THIRSTY soil, rich in CALCIUM. Bajra, gram.",
        districts: ["Jaisalmer", "Bikaner", "Barmer", "Jodhpur"],
        also: ["Churu", "Sikar", "Jhunjhunun"],
      },
      {
        name: "Brown-sandy",
        color: BROWN,
        note: "Luni basin side, rich in PHOSPHATE. Cumin, isabgol.",
        districts: ["Pali", "Nagaur", "Jalor", "Churu", "Sikar", "Jhunjhunun", "Sirohi"],
        also: ["Jodhpur"],
      },
      {
        name: "Saline",
        color: SALT,
        note: "REH, in the canal areas of IGNP and Narmada. Least productive.",
        districts: ["Ganganagar", "Hanumangarh"],
        also: ["Bikaner", "Jalor", "Barmer"],
      },
      { name: "Alluvial", color: GREEN, note: "MOST FERTILE, rich in POTASH. Wheat, mustard.", districts: [...EAST, "Jaipur", "Tonk", "Sawai Madhopur"] },
      { name: "Black", color: BLACK, note: "REGUR, from basalt. Holds the MOST water. Cotton, soybean.", districts: HADOTI },
      {
        name: "Red-loamy",
        color: RED,
        note: "VAGAD. Iron oxide makes it red. Maize.",
        districts: ["Banswara", "Dungarpur"],
        also: ["Udaipur", "Chittaurgarh"],
      },
      { name: "Red-black", color: "#8b4a5c", note: "Mixed zone. OPIUM, maize, cotton.", districts: ["Bhilwara", "Chittaurgarh"], also: ["Jhalawar"] },
      {
        name: "Red-yellow",
        color: YELLOW,
        note: "MEWAR and the BANAS basin. Mustard, jowar.",
        districts: ["Rajsamand", "Udaipur", "Ajmer"],
        also: ["Bhilwara", "Chittaurgarh", "Tonk", "Sawai Madhopur"],
      },
    ],
  },
  agri: {
    title: "Soils of Rajasthan",
    ask: "Soil of",
    label: "14 types",
    short: "Agri",
    skip: ["Hanumangarh"],
    zones: [
      { name: "Sierozem", color: "#a9a58c", note: "Grey desert soil. SRI GANGANAGAR.", districts: ["Ganganagar"] },
      {
        name: "Riverine",
        color: "#6fa8c9",
        note: "Ghaggar bed. SRI GANGANAGAR; Hanumangarh was part of it till 1994.",
        districts: ["Hanumangarh"],
        also: ["Ganganagar"],
      },
      { name: "Gypsiferous", color: "#cfd3dc", note: "Soil with gypsum. BIKANER.", districts: ["Bikaner"] },
      { name: "Hilly", color: "#7d8f5a", note: "UDAIPUR and KOTA.", districts: ["Udaipur"], also: ["Kota"] },
      {
        name: "Red loamy",
        color: RED,
        note: "MAHI basin; also south Udaipur and Chittorgarh.",
        districts: ["Banswara", "Dungarpur"],
        also: ["Udaipur", "Chittaurgarh"],
      },
      { name: "Calci brown", color: "#c9904e", note: "Desert soil of JAISALMER and BIKANER.", districts: ["Jaisalmer"], also: ["Bikaner"] },
      {
        name: "Non-calci brown",
        color: BROWN,
        note: "Nagaur and Shekhawati to Jaipur and Alwar.",
        districts: ["Nagaur", "Sikar", "Jhunjhunun", "Jaipur"],
        also: ["Ajmer", "Alwar"],
      },
      { name: "New brown", color: "#8a5f3a", note: "AJMER and BHILWARA.", districts: ["Ajmer", "Bhilwara"] },
      {
        name: "Grey-brown alluvial",
        color: "#8f927a",
        note: "LUNI basin.",
        districts: ["Pali", "Jalor", "Sirohi"],
        also: ["Jodhpur", "Nagaur"],
      },
      {
        name: "Yellow-brown",
        color: YELLOW,
        note: "BANAS basin.",
        districts: ["Rajsamand", "Chittaurgarh", "Tonk", "Sawai Madhopur"],
        also: ["Bhilwara", "Udaipur", "Ajmer"],
      },
      {
        name: "Desert",
        color: SAND,
        note: "The four desert districts and Shekhawati.",
        districts: ["Jodhpur", "Churu"],
        also: ["Jaisalmer", "Bikaner", "Barmer", "Sikar", "Jhunjhunun"],
      },
      { name: "Sand dune", color: "#efd28a", note: "Only the four desert districts.", districts: ["Barmer"], also: ["Jaisalmer", "Bikaner", "Jodhpur"] },
      { name: "New alluvial", color: GREEN, note: "The eastern plain.", districts: EAST, also: ["Sawai Madhopur", "Tonk"] },
      { name: "Black", color: BLACK, note: "Medium deep. HADOTI.", districts: HADOTI },
    ],
  },
  usda: {
    title: "Soils of Rajasthan",
    ask: "Soil of",
    label: "5 orders",
    short: "USDA",
    zones: [
      {
        name: "Aridisol",
        color: YELLOW,
        note: "Far west, arid. SECOND most found.",
        districts: ["Jaisalmer", "Bikaner", "Barmer", "Jodhpur"],
        also: ["Churu", "Sikar", "Jhunjhunun"],
      },
      {
        name: "Entisol",
        color: SAND,
        note: "MOST FOUND. Young soil, west of the Aravalli.",
        districts: ["Ganganagar", "Hanumangarh", "Churu", "Nagaur", "Jalor", "Sikar", "Jhunjhunun"],
      },
      { name: "Alfisol", color: GREEN, note: "EASTERN plains.", districts: [...EAST, "Jaipur", "Sawai Madhopur", "Tonk", "Ajmer"] },
      {
        name: "Inceptisol",
        color: RED,
        note: "South: MEWAR, VAGAD and Pali.",
        districts: ["Bhilwara", "Chittaurgarh", "Udaipur", "Rajsamand", "Banswara", "Dungarpur", "Pali", "Sirohi"],
      },
      { name: "Vertisol", color: BLACK, note: "HADOTI. The black soil.", districts: HADOTI },
    ],
  },
  problems: {
    title: "Where the soil is sick",
    ask: "Main soil problem of",
    none: "not marked in this list",
    label: "Problems",
    short: "Sick",
    zones: [
      {
        name: "Wind erosion",
        color: SAND,
        note: "The MAIN problem of Rajasthan's soil.",
        districts: ["Jaisalmer", "Barmer", "Bikaner", "Jodhpur", "Churu", "Nagaur"],
      },
      { name: "Sheet erosion", color: "#5b8fc4", note: "Rain on slopes. The book names these two.", districts: ["Rajsamand", "Sirohi"] },
      { name: "Ravines", color: "#a5673f", note: "Gully erosion of the CHAMBAL.", districts: ["Dhaulpur", "Karauli", "Sawai Madhopur", "Kota"] },
      {
        name: "Salt and sem",
        color: SALT,
        note: "Canal areas. BADOPAL (Hanumangarh) has sem; Sanchore (Jalore) has salt.",
        districts: ["Ganganagar", "Hanumangarh", "Jalor"],
        also: ["Bikaner", "Barmer"],
      },
    ],
  },
};

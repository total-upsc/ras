import type { SoilSystem } from "./soils";

// Ten agro-climatic zones on the old district borders. Churu and Sirohi are split between two zones.
export const FARM_ZONES: Record<string, SoilSystem> = {
  zones: {
    title: "Ten farming zones",
    ask: "Zone of",
    label: "10 zones",
    short: "10 zones",
    skip: ["Churu", "Sirohi"],
    zones: [
      { name: "I-A Western Dry", color: "#e0b65a", note: "Rain 20-37 cm. Bajra, moth, guar; CUMIN, ISABGOL.", districts: ["Jodhpur", "Barmer"] },
      {
        name: "I-B Canal North",
        color: "#6fb7e0",
        note: "Rain 10-35 cm, but canals. COTTON, sugarcane; wheat, mustard.",
        districts: ["Ganganagar", "Hanumangarh"],
      },
      { name: "I-C Hyper-dry", color: "#c98f3a", note: "LARGEST. Rain 10-35 cm. Bajra, guar, GROUNDNUT.", districts: ["Bikaner", "Jaisalmer", "Churu"] },
      {
        name: "II-A Shekhawati",
        color: "#e89a6a",
        note: "Rain 30-50 cm. Rivers never reach the sea. Bajra, pulses; ONION.",
        districts: ["Sikar", "Jhunjhunun", "Nagaur"],
        also: ["Churu"],
      },
      { name: "II-B Luni", color: "#b9785a", note: "Rain 30-50 cm. Bajra, guar, CASTOR; cumin, isabgol.", districts: ["Pali", "Jalor", "Sirohi"] },
      {
        name: "III-A Semi-dry East",
        color: "#a9c46a",
        note: "Rain 50-70 cm. Bajra, jowar; wheat, gram, BARLEY.",
        districts: ["Jaipur", "Ajmer", "Dausa", "Tonk"],
      },
      {
        name: "III-B Flood East",
        color: "#4f8fd0",
        note: "FLOODS. Rain 50-70 cm. Bajra, til; wheat, MUSTARD.",
        districts: ["Alwar", "Bharatpur", "Dhaulpur", "Karauli", "Sawai Madhopur"],
      },
      {
        name: "IV-A Sub-humid South",
        color: "#6fae5a",
        note: "Rain 50-90 cm. MAIZE, jowar; wheat, gram, OPIUM.",
        districts: ["Udaipur", "Chittaurgarh", "Rajsamand", "Bhilwara"],
        also: ["Sirohi"],
      },
      { name: "IV-B Humid South", color: "#2f8f6a", note: "SMALLEST. Rain 50-110 cm. Maize, RICE. Pratapgarh too.", districts: ["Banswara", "Dungarpur"] },
      {
        name: "V Humid South-East",
        color: "#8a6fc0",
        note: "HADOTI. Rain 65-110 cm. SOYBEAN, rice; wheat, CORIANDER.",
        districts: ["Kota", "Bundi", "Baran", "Jhalawar"],
      },
    ],
  },
};

// Panch Gaurav: the crop or farm product chosen for each district (Pratapgarh, not on this map: kalonji).
const FRUIT: Record<string, string> = {
  Banswara: "Mango",
  Dungarpur: "Mango",
  Bhilwara: "Orange",
  Jhalawar: "Orange",
  Chittaurgarh: "Custard apple",
  Rajsamand: "Custard apple",
  Udaipur: "Custard apple",
  Hanumangarh: "Kinnow",
  Ganganagar: "Kinnow",
  Jaipur: "Amla",
  Jaisalmer: "Dates",
  Jalor: "Pomegranate",
  "Sawai Madhopur": "Guava",
};
const SPICE: Record<string, string> = {
  Alwar: "Onion",
  Sikar: "Onion",
  Baran: "Garlic",
  Dhaulpur: "Potato",
  Jodhpur: "Cumin",
  Kota: "Coriander",
  Dausa: "Fennel",
  Sirohi: "Fennel",
};
const GRAIN: Record<string, string> = {
  Bundi: "Rice",
  Bikaner: "Moth",
  Nagaur: "Moong",
  Jhunjhunun: "Mustard",
  Tonk: "Mustard",
  Karauli: "Sesame",
};
const OTHER: Record<string, string> = { Ajmer: "Rose", Barmer: "Isabgol", Bharatpur: "Honey", Churu: "Aloe vera", Pali: "Mehndi" };

export const DISTRICT_CROPS: Record<string, SoilSystem> = {
  crops: {
    title: "One district, one crop",
    ask: "Panch Gaurav crop of",
    label: "Panch Gaurav",
    short: "Panch Gaurav",
    askFacts: true,
    zones: [
      { name: "Fruit", color: "#e0762f", note: "From dates in the desert to mango in the wet south.", districts: Object.keys(FRUIT) },
      { name: "Spice or vegetable", color: "#5f9e62", note: "Onion, garlic, potato, cumin, coriander, fennel.", districts: Object.keys(SPICE) },
      { name: "Grain, pulse, oil", color: "#d9b13f", note: "Rice, moth, moong, mustard, sesame.", districts: Object.keys(GRAIN) },
      { name: "Special", color: "#c0649a", note: "Rose, isabgol, honey, aloe vera, mehndi.", districts: Object.keys(OTHER) },
    ],
    facts: { ...FRUIT, ...SPICE, ...GRAIN, ...OTHER },
  },
};

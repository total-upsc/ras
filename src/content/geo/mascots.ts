import type { SoilSystem } from "./soils";

// Wildlife mascot of each old district (Pratapgarh, not on this map: flying squirrel).
const BIRDS: Record<string, string> = {
  Ajmer: "Kharmor",
  Banswara: "Jacana",
  Bharatpur: "Sarus crane",
  Bikaner: "Sandgrouse",
  Bhilwara: "Peacock",
  Bundi: "Surkhab",
  Dhaulpur: "Pachira",
  Dungarpur: "Janghil",
  Hanumangarh: "Small kingfisher",
  Jaisalmer: "Godawan",
  Jhalawar: "Gagroni parrot",
  Jhunjhunun: "Black partridge",
  Jodhpur: "Kurja",
  Nagaur: "Rajhans",
  Sikar: "Shaheen falcon",
  Sirohi: "Junglefowl",
  Tonk: "Hans",
};
const MAMMALS: Record<string, string> = {
  Alwar: "Sambhar deer",
  Barmer: "Desert fox",
  Chittaurgarh: "Chousingha",
  Churu: "Blackbuck",
  Dausa: "Rabbit",
  Jaipur: "Chital",
  Jalor: "Bear",
  Kota: "Otter",
  Pali: "Leopard",
  Rajsamand: "Wolf",
  "Sawai Madhopur": "Tiger",
  Ganganagar: "Chinkara",
  Udaipur: "Kabar bijju",
};
const REPTILES: Record<string, string> = { Baran: "Mugger crocodile", Karauli: "Gharial" };

export const MASCOTS: Record<string, SoilSystem> = {
  mascots: {
    title: "District mascots",
    ask: "Mascot of",
    label: "Mascots",
    short: "Mascots",
    askFacts: true,
    zones: [
      { name: "Bird", color: "#6fa8d6", note: "17 districts chose a bird.", districts: Object.keys(BIRDS) },
      { name: "Mammal", color: "#d99a4a", note: "13 on this map, and PRATAPGARH: flying squirrel.", districts: Object.keys(MAMMALS) },
      { name: "Reptile", color: "#5f9e62", note: "Only two: BARAN mugger, KARAULI gharial.", districts: Object.keys(REPTILES) },
    ],
    facts: { ...BIRDS, ...MAMMALS, ...REPTILES },
  },
};

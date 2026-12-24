import type { SoilSystem } from "./soils";

// Forests of Rajasthan on the old district borders. Broad belts of the book; ranks from ISFR 2023.
export const FORESTS: Record<string, SoilSystem> = {
  types: {
    title: "Five forest types",
    ask: "Main forest of",
    label: "5 forest types",
    short: "Types",
    zones: [
      { name: "Evergreen", color: "#1f6b45", note: "150 cm and more. MOUNT ABU only, a small part of Sirohi.", districts: [], also: ["Sirohi"] },
      {
        name: "Teak",
        color: "#4f9a4a",
        note: "75 to 110 cm. VAGAD, south Udaipur and HADOTI. Most in BANSWARA.",
        districts: ["Banswara", "Dungarpur", "Udaipur", "Baran", "Jhalawar", "Kota"],
      },
      {
        name: "Dry deciduous",
        color: "#a3bf4f",
        note: "50 to 80 cm. MEWAR and the east. Most ECONOMIC value.",
        districts: ["Bhilwara", "Rajsamand", "Chittaurgarh", "Sirohi", "Bundi", "Tonk", "Sawai Madhopur", "Karauli", "Dhaulpur", "Bharatpur", "Dausa"],
        also: ["Alwar", "Udaipur"],
      },
      {
        name: "Dhok",
        color: "#d8b84a",
        note: "30 to 60 cm. Middle ARAVALLI and the dry belt beside it. MOST found.",
        districts: ["Ajmer", "Jaipur", "Alwar", "Sikar", "Jhunjhunun", "Nagaur", "Pali", "Jalor", "Jodhpur"],
        also: ["Sawai Madhopur", "Karauli"],
      },
      {
        name: "Thorny",
        color: "#d98a4a",
        note: "Below 30 cm. The desert WEST.",
        districts: ["Jaisalmer", "Bikaner", "Barmer", "Churu", "Ganganagar", "Hanumangarh"],
        also: ["Jodhpur"],
      },
    ],
  },
  rank: {
    title: "First and last districts",
    ask: "Which group has",
    none: "in the middle",
    label: "First and last",
    short: "Ranks",
    zones: [
      { name: "Top by %", color: "#2f7d4a", note: "U-P-S-K: Udaipur, Pratapgarh, Sirohi, Karauli.", districts: ["Udaipur", "Sirohi", "Karauli"] },
      { name: "Top by area only", color: "#8fbf5a", note: "Alwar is 2nd and Chittorgarh 4th by area.", districts: ["Alwar", "Chittaurgarh"] },
      { name: "Bottom by %", color: "#cf6a3a", note: "C-J-B-J: Churu, Jodhpur, Bikaner, Jaisalmer.", districts: ["Churu", "Jodhpur", "Bikaner", "Jaisalmer"] },
      {
        name: "Bottom by area only",
        color: "#e3b35c",
        note: "Hanumangarh is 2nd and Sri Ganganagar 4th from the bottom by area.",
        districts: ["Hanumangarh", "Ganganagar"],
      },
    ],
    facts: {
      Udaipur: "23.60%, 2,766 sq km, FIRST in both",
      Sirohi: "17.50%",
      Karauli: "15.18%",
      Alwar: "1,199 sq km. FIRST in very dense forest",
      Chittaurgarh: "988 sq km",
      Churu: "0.45%, 63 sq km, LAST in both",
      Jodhpur: "0.49%, 111 sq km",
      Bikaner: "0.86%",
      Jaisalmer: "0.89%",
      Hanumangarh: "92 sq km",
      Ganganagar: "113 sq km",
      Baran: "Biggest LOSS since 2021",
      Sikar: "Biggest GAIN since 2021",
    },
  },
};

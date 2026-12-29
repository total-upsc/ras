import type { DiagramProps } from "./Frame";
import PlaceMap, { dot, type Dot, type PlaceSet } from "./PlaceMap";

const d = (color: string, ...a: Parameters<typeof dot>): Dot => ({ ...dot(...a), color });
const SETS: Record<string, PlaceSet> = {
  heat: {
    label: "Heat power",
    short: "Heat",
    mark: "site",
    aravalli: true,
    key: [
      ["Coal", "#d2503c"],
      ["Lignite", "#a9713d"],
      ["Gas", "#3f97d6"],
      ["Nuclear", "#8a6fc0"],
    ],
    dots: [
      d("#d2503c", "Suratgarh", 73.9, 29.32, "LARGEST thermal station, 2,820 MW", "Sri Ganganagar. First super thermal station."),
      d("#d2503c", "Kota", 75.82, 25.2, "FIRST thermal station, 1983", "1,240 MW."),
      d("#d2503c", "Chhabra", 76.98, 24.55, "Second largest, 2,320 MW, state owned", "Baran."),
      d("#d2503c", "Kawai", 76.65, 24.85, "ADANI station of Baran, 1,320 MW", "Private, 2013."),
      d("#d2503c", "Kalisindh", 76.1, 24.5, "Coal station of JHALAWAR, 1,200 MW", "RAS 2023."),
      d("#a9713d", "Kapurdi-Jalipa", 71.45, 25.8, "PRIVATE lignite station, 1,080 MW", "Barmer. RAS 2016."),
      d("#a9713d", "Giral", 71.15, 26.1, "Lignite station built with GERMAN help", "Barmer, 250 MW.", true),
      d("#a9713d", "Barsingsar", 73.2, 27.8, "Lignite station of BIKANER", "250 MW, run by the centre (Neyveli)."),
      d("#3f97d6", "Anta", 76.3, 25.15, "FIRST gas station of Rajasthan, 1989", "Baran, NTPC."),
      d("#3f97d6", "Ramgarh", 70.5, 27.37, "First gas station of the STATE government", "Jaisalmer."),
      d("#3f97d6", "Dholpur", 77.88, 26.7, "Gas station of the far EAST", "330 MW, 2007.", true),
      d("#8a6fc0", "Rawatbhata", 75.55, 24.85, "NUCLEAR station built with CANADA", "Chittorgarh. Second in India."),
      d("#8a6fc0", "Mahi Banswara", 74.4, 23.55, "SECOND nuclear site, 2,800 MW", "Foundation stone 25 September 2025."),
    ],
  },
  water: {
    label: "Water power",
    short: "Water",
    mark: "site",
    aravalli: true,
    key: [
      ["Dam with power", "#3f97d6"],
      ["Dam without power", "#8a8f98"],
      ["Water battery", "#4f9d8a"],
    ],
    dots: [
      d("#3f97d6", "Rana Pratap Sagar", 75.5, 24.85, "172 MW, the BIGGEST dam station of the state", "Chittorgarh."),
      d("#3f97d6", "Jawahar Sagar", 75.7, 25.05, "99 MW on the CHAMBAL", "Kota and Bundi."),
      d("#8a8f98", "Kota Barrage", 75.9, 25.25, "Chambal dam with NO power", "Only gives water to fields."),
      d("#3f97d6", "Mahi Bajaj Sagar", 74.55, 23.63, "140 MW, ALL of it for Rajasthan", "Banswara."),
      d("#3f97d6", "Jakham", 74.6, 24.2, "Small station of PRATAPGARH, 5.4 MW", "Pratapgarh."),
      d("#4f9d8a", "Shahpur", 77.15, 25.2, "PUMPED STORAGE of Baran, 1,800 MW", "Being built, target 2030-31."),
    ],
  },
  solar: {
    label: "Solar",
    mark: "site",
    aravalli: true,
    key: [
      ["Solar park", "#d9a63a"],
      ["First of its kind", "#e0762f"],
    ],
    dots: [
      d("#d9a63a", "Bhadla", 71.9, 27.55, "LARGEST running solar park, 2,245 MW", "Phalodi, once Jodhpur."),
      d("#d9a63a", "Pugal", 72.8, 28.5, "Being built with a huge BATTERY, 2,450 MW", "Bikaner."),
      d("#d9a63a", "Nokh", 72.25, 27.35, "Park of 925 MW, all running", "Jaisalmer district."),
      d("#d9a63a", "Fatehgarh", 71.15, 26.5, "ADANI and state park of JAISALMER, 1,500 MW", "1,496 MW is running."),
      d("#e0762f", "Dhursar", 71.75, 26.85, "AMBANI solar plant", "Jaisalmer."),
      d("#e0762f", "Khinvsar", 73.4, 26.98, "FIRST PRIVATE solar project", "Nagaur."),
    ],
  },
  wind: {
    label: "Wind",
    mark: "site",
    aravalli: true,
    key: [["Wind", "#4f9d8a"]],
    dots: [
      d("#4f9d8a", "Amar Sagar", 70.72, 26.82, "FIRST wind plant, 14 August 1999", "Jaisalmer, 2 MW."),
      d("#4f9d8a", "Bada Bagh", 71.02, 27.08, "LARGEST wind park, also the first private one", "Jaisalmer."),
      d("#4f9d8a", "Devgarh", 74.66, 24.05, "SECOND wind plant, far SOUTH", "Pratapgarh, 2000."),
      d("#4f9d8a", "Phalodi", 72.36, 27.13, "THIRD wind plant, 2001", "Phalodi."),
      d("#4f9d8a", "Harsh", 75.17, 27.5, "Wind on a HILL of Sikar", "Outside the desert."),
    ],
  },
  bio: {
    label: "Biomass",
    mark: "site",
    aravalli: true,
    key: [
      ["Biomass", "#5f9e62"],
      ["Biogas, biodiesel", "#e0762f"],
    ],
    dots: [
      d("#5f9e62", "Padampur", 73.62, 29.7, "FIRST biomass plant, 2003", "Sri Ganganagar."),
      d("#5f9e62", "Sangaria", 74.47, 29.8, "Biomass plant of HANUMANGARH", "Far north."),
      d("#5f9e62", "Khatoli-Uniara", 76.0, 25.9, "Biomass plant of TONK", "Tonk."),
      d("#5f9e62", "Rangpur", 75.9, 25.25, "Biomass plant of KOTA", "Kota."),
      d("#5f9e62", "Bagsari", 71.9, 24.9, "Biomass plant of JALORE", "South-west."),
      d("#5f9e62", "Chanderiya", 74.66, 24.97, "Biomass plant of CHITTORGARH", "Also known for zinc."),
      d("#5f9e62", "Kotputli", 76.2, 27.7, "Biomass plant on the way to DELHI", "Kotputli-Behror."),
      d("#e0762f", "Udaipur", 73.7, 24.55, "Most scope for BIOGAS", "Biodiesel too, at Kaladwas."),
    ],
  },
};
const TITLE: Record<string, string> = {
  heat: "Heat power stations",
  water: "Water power",
  solar: "Solar parks",
  wind: "Wind farms",
  bio: "Biomass and biogas",
};
const GROUP: Record<string, string[]> = { wind: ["wind", "solar"], solar: ["solar", "wind"] };

/** Power stations of Rajasthan by fuel, each with a clue quiz. */
export default function EnergyMap({ props }: DiagramProps) {
  const first = (props?.view as string) ?? "heat";
  return <PlaceMap title={TITLE[first]!} sets={Object.fromEntries((GROUP[first] ?? [first]).map((k) => [k, SETS[k]!]))} first={first} />;
}

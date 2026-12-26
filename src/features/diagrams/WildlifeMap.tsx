import { RIVER_LINES, type Pt } from "@/content/geo/rivers";
import type { DiagramProps } from "./Frame";
import PlaceMap, { dot, type Dot, type PlaceSet } from "./PlaceMap";

const BIG = "#e0762f";
const BIRD = "#3f97d6";
const WATER = "#2fa3a0";
const GRASS = "#d9a63a";
const HILL = "#4fa35a";
const d = (color: string, ...a: Parameters<typeof dot>): Dot => ({ ...dot(...a), color });
// only the Aravalli and the Chambal, because most sanctuaries follow one of them
const BASE: { mark: "site"; aravalli: boolean; lines: [Pt[], string][] } = { mark: "site", aravalli: true, lines: [[RIVER_LINES.Chambal!.pts, "#5bb8ea"]] };
const KEY: [string, string][] = [
  ["Tiger or leopard", BIG],
  ["Bird", BIRD],
  ["Water animal", WATER],
  ["Desert or grass", GRASS],
  ["Hill or forest", HILL],
];

const SETS: Record<string, PlaceSet> = {
  animals: {
    label: "Who lives where",
    short: "Animals",
    ...BASE,
    key: KEY,
    dots: [
      d(BIRD, "Desert NP", 70.55, 26.6, "GODAWAN, the state bird", "Desert fox and desert cat too."),
      d(GRASS, "Tal Chhapar", 74.43, 27.8, "BLACKBUCK", "It eats mochiya grass. Churu."),
      d(BIRD, "Khichan", 72.42, 27.13, "KURJA, the winter guest", "Phalodi, October to March."),
      d(BIRD, "Jodbeed", 73.25, 27.96, "VULTURES", "Bikaner."),
      d(BIG, "Sariska", 76.42, 27.35, "TIGERS that came back", "Alwar. Green pigeon too."),
      d(BIG, "Ranthambore", 76.45, 26.02, "MOST tigers, and the caracal", "Sawai Madhopur."),
      d(BIRD, "Keoladeo", 77.52, 27.16, "SARUS crane and water birds", "Bharatpur.", true),
      d(WATER, "Chambal", 77.3, 26.25, "GHARIAL and dolphin", "Clean, deep water all year."),
      d(BIRD, "Darrah", 75.98, 24.8, "GAGRONI PARROT", "Kota, Jhalawar."),
      d(HILL, "Sitamata", 74.45, 24.12, "FLYING SQUIRREL", "Pratapgarh. It glides from tree to tree at night."),
      d(HILL, "Kumbhalgarh", 73.52, 25.12, "WOLF and four-horned chousingha", "Rajsamand side."),
      d(HILL, "Mount Abu", 72.74, 24.6, "JUNGLEFOWL and green munia", "Sirohi. Sloth bear too.", true),
      d(BIG, "Jawai", 73.15, 25.4, "LEOPARD on bare rocks", "Pali.", true),
      d(BIRD, "Arwar", 75.0, 26.05, "KHARMOR, the lesser florican", "Ajmer, in the rains."),
      d(GRASS, "Rankhar", 71.4, 24.75, "WILD ASS", "Jalore, near the Rann."),
    ],
  },
  tigers: {
    label: "Tiger reserves",
    short: "Tigers",
    ...BASE,
    zoom: [72.6, 28.6, 78.6, 23.8],
    dots: [
      d(BIG, "Ranthambore", 76.45, 26.02, "No. 1, 1973, MOST tigers", "72 tigers in 2026."),
      d(BIG, "Sariska", 76.42, 27.35, "No. 2, 1978, alone in the NORTH", "56 tigers in 2026."),
      d(BIG, "Mukundara Hills", 75.95, 24.82, "No. 3, 2013, KOTA side", "Old name Darrah."),
      d(BIG, "Ramgarh Vishdhari", 75.5, 25.6, "No. 4, 2022, BUNDI", "The bridge between no. 1 and no. 3."),
      d(BIG, "Dholpur-Karauli", 77.4, 26.55, "No. 5, 2023, the NEWEST", "Asked in RAS 2023.", true),
      d("#8a8f98", "Kumbhalgarh", 73.55, 25.15, "Only PROPOSED, not a reserve yet", "Final order pending."),
    ],
  },
  north: {
    label: "North and west",
    short: "North",
    ...BASE,
    zoom: [69.3, 29.2, 80, 25.1],
    dots: [
      d(BIRD, "Desert NP", 70.55, 26.6, "LARGEST sanctuary, godawan", "Jaisalmer and Barmer, 3,162 sq km."),
      d(GRASS, "Tal Chhapar", 74.43, 27.8, "BLACKBUCK of Churu", "7 sq km."),
      d(BIG, "Sariska", 76.42, 27.45, "Tiger sanctuary of ALWAR", "By law not a national park."),
      d(HILL, "Nahargarh", 75.8, 26.98, "Sanctuary with a biological park, JAIPUR", "Lion and tiger safari.", true),
      d(BIG, "Jamwa Ramgarh", 76.05, 27.1, "LEOPARD sanctuary near an old dam, JAIPUR", "Do not mix it with Ramgarh Vishdhari of Bundi."),
      d(BIRD, "Band Baretha", 77.35, 26.95, "Birds of BHARATPUR", "Baretha lake on the Kakund."),
      d(HILL, "Dholpur three", 77.68, 26.62, "Three small ones side by side, V-R-K", "Van Vihar, Ramsagar, Kesarbagh."),
      d(BIG, "Kailadevi", 76.85, 26.3, "SECOND LARGEST sanctuary, KARAULI", "Part of the Ranthambore reserve.", true),
      d(BIG, "Sawai Mansingh", 76.4, 25.9, "Beside Ranthambore, named after a king of Jaipur", "Sawai Madhopur.", true),
      d(WATER, "National Chambal", 77.15, 26.02, "GHARIAL, shared by THREE states", "Rajasthan, MP and UP."),
    ],
  },
  south: {
    label: "Mewar and Hadoti",
    short: "South",
    ...BASE,
    zoom: [72.1, 26.2, 77.7, 23.6],
    dots: [
      d(HILL, "Mount Abu", 72.74, 24.6, "HIGHEST sanctuary, junglefowl", "Sirohi."),
      d(HILL, "Kumbhalgarh", 73.52, 25.12, "WOLF; Ranakpur temple", "Rajsamand, Udaipur, Pali."),
      d(BIG, "Todgarh Raoli", 74.0, 25.7, "Leopard and bear, BEAWAR side", "Named after James Tod."),
      d(HILL, "Phulwari ki Nal", 73.2, 24.15, "MOUSE DEER, west edge of Udaipur", "Mansi and Wakal rivers."),
      d(HILL, "Sajjangarh", 73.63, 24.6, "SMALLEST sanctuary", "Monsoon Palace, Udaipur."),
      d(BIG, "Jaisamand", 73.95, 24.25, "LEOPARD beside a big lake", "Ruthi Rani palace, Udaipur."),
      d(HILL, "Sitamata", 74.45, 24.12, "FLYING SQUIRREL and teak", "Pratapgarh. Jakham dam."),
      d(BIG, "Bassi", 74.82, 25.03, "Leopard, CHITTORGARH", "Not in Bundi."),
      d(WATER, "Bhainsrorgarh", 75.45, 24.85, "GHARIAL where the Brahmani meets the Chambal", "Chittorgarh.", true),
      d(WATER, "Jawahar Sagar", 75.68, 25.02, "GHARIAL beside a Chambal dam, KOTA", "Crocodile too."),
      d(BIRD, "Darrah", 76.0, 24.76, "GAGRONI PARROT", "Kota, Jhalawar."),
      d(HILL, "Shergarh", 76.6, 24.72, "The BARAN one that RPSC put in Bundi", "Snakes. Parwan river."),
      d(BIG, "Ramgarh Vishdhari", 75.5, 25.58, "TIGER path of BUNDI", "Now a tiger reserve."),
    ],
  },
  "res-north": {
    label: "Reserves: north",
    short: "Res. north",
    ...BASE,
    zoom: [69.6, 29.2, 77.7, 25.4],
    dots: [
      d(BIRD, "Jodbeed Gadhwala", 73.33, 27.96, "VULTURES of BIKANER", "RAS 2016."),
      d(BIRD, "Kurja reserve", 72.42, 27.2, "Demoiselle cranes of PHALODI", "Khichan."),
      d(GRASS, "Gogelav", 73.67, 27.17, "NAGAUR, asked in RAS 2016 and 2021", "3.6 sq km."),
      d(GRASS, "Rotu", 74.22, 27.42, "The second one of NAGAUR", "0.7 sq km."),
      d(GRASS, "Guda Bishnoiyan", 73.05, 26.1, "JODHPUR, land of the Bishnois", "RAS 2016."),
      d(HILL, "Mansa Mata", 75.5, 27.75, "JHUNJHUNU, 102 sq km", "RAS 2024 list."),
      d(GRASS, "Beed Jhunjhunu", 75.4, 28.15, "Grass field in the NORTH-EAST", "RAS 2016. Beed means grassland."),
      d(HILL, "Baleshwar", 75.92, 27.68, "LARGEST reserve, SIKAR", "222 sq km."),
      d(BIG, "Jhalana-Amagarh", 75.85, 26.88, "LEOPARD inside JAIPUR city", "Project Leopard began here."),
      d(GRASS, "Mokla", 71.2, 26.7, "New one of JAISALMER, 2025", "43 sq km."),
    ],
  },
  "res-south": {
    label: "Reserves: south",
    short: "Res. south",
    ...BASE,
    zoom: [70.8, 26.8, 77.9, 23.5],
    dots: [
      d(HILL, "Bisalpur", 75.46, 25.92, "FIRST reserve, 2008, TONK", "Beside the dam."),
      d(GRASS, "Sorsan", 76.3, 25.1, "The BARAN one that RPSC put in Bundi", "Three parts. RAS 2024."),
      d(HILL, "Shahabad", 77.15, 25.25, "SECOND LARGEST, far EAST", "Baran. Cheetahs from Kuno walk in here.", true),
      d(HILL, "Banjh Amli", 76.88, 24.86, "South of BARAN, 146 sq km", "One of Baran's seven."),
      d(GRASS, "Hamirgarh", 74.62, 25.2, "BHILWARA", "RAS 2024 list."),
      d(BIG, "Jawai Bandh", 73.15, 25.1, "LEOPARD of PALI", "Two parts."),
      d(GRASS, "Rankhar", 71.45, 24.72, "WILD ASS of JALORE", "RAS 2024 list."),
      d(HILL, "Sundha Mata", 72.37, 24.85, "BEAR reserve", "Jalore and Sirohi."),
      d(BIRD, "Kharmor reserve", 75.0, 26.1, "Lesser florican of AJMER", "Arwar.", true),
      d(BIRD, "Ummedganj", 75.9, 25.13, "Birds of KOTA", "2.7 sq km.", true),
      d(WATER, "Baghdarrah", 73.75, 24.52, "CROCODILE of UDAIPUR", "Udaipur also has Mahseer (fish) and Amrakh (leopard)."),
    ],
  },
};
const PAIR: Record<string, string[]> = {
  animals: ["animals", "tigers"],
  tigers: ["tigers", "animals"],
  north: ["north", "south"],
  south: ["south", "north"],
  "res-north": ["res-north", "res-south"],
  "res-south": ["res-south", "res-north"],
};
const TITLE: Record<string, string> = {
  animals: "Animals of Rajasthan",
  tigers: "Animals of Rajasthan",
  north: "26 sanctuaries: main ones",
  south: "26 sanctuaries: main ones",
};

/** Animals, tiger reserves, sanctuaries and conservation reserves, each view with a clue quiz. */
export default function WildlifeMap({ props }: DiagramProps) {
  const first = (props?.view as string) ?? "animals";
  return <PlaceMap title={TITLE[first] ?? "Conservation reserves"} sets={Object.fromEntries(PAIR[first]!.map((k) => [k, SETS[k]!]))} first={first} />;
}

import { NORTH_RIVERS } from "@/content/geo/canals";
import type { DiagramProps } from "./Frame";
import PlaceMap, { dot as d, type PlaceSet } from "./PlaceMap";

const BLUE = "#3f97d6";
const SETS: Record<string, PlaceSet> = {
  own: {
    label: "Chambal + Mahi",
    short: "Own",
    mark: "dam",
    zoom: [73.0, 25.75, 77.4, 22.8],
    lines: [
      [
        [
          [75.86, 25.2],
          [76.05, 25.12],
          [76.3, 25.05],
          [76.55, 24.95],
          [76.8, 24.75],
          [77.0, 24.55],
        ],
        "#1fa39a",
      ],
      [
        [
          [75.86, 25.2],
          [75.95, 25.32],
          [75.85, 25.45],
          [75.62, 25.47],
        ],
        "#1fa39a",
      ],
    ],
    dots: [
      d("Gandhi Sagar", 75.55, 24.62, "First dam of the Chambal, in MP", "Mandsaur. 115 MW, Stage I."),
      d("Rana Pratap Sagar", 75.58, 24.93, "Largest dam of Rajasthan by stored water", "Rawatbhata, Chittorgarh. 172 MW, Stage II.", true),
      d("Jawahar Sagar", 75.73, 25.09, "PICK-UP dam of the Chambal", "Kota-Bundi. 99 MW, Stage III.", true),
      d("Kota barrage", 75.86, 25.2, "IRRIGATION dam, no power", "Left canal to Bundi, right canal to Baran and MP."),
      d("Mahi Bajaj Sagar", 74.55, 23.62, "LONGEST dam of Rajasthan", "Borkheda, Banswara. 3,109 m."),
      d("Kagdi", 74.43, 23.5, "PICK-UP dam of the Mahi", "Banswara."),
      d("Kadana", 73.82, 23.29, "Mahi dam of GUJARAT, 240 MW", "Its backwater reaches Dungarpur.", true),
    ],
  },
  north: {
    label: "North",
    mark: "dam",
    zoom: [73.6, 32.6, 78.9, 29.7],
    lines: NORTH_RIVERS.map((r) => [r, BLUE]),
    dots: [
      d("Bhakra", 76.44, 31.43, "Highest straight GRAVITY dam, 226 m", "Sutlej, Bilaspur (HP). Govind Sagar lies behind it."),
      d("Nangal", 76.35, 31.28, "Gives the Bhakra canal and the Bist canal", "Sutlej, Ropar (Punjab).", true),
      d("Pong", 75.95, 31.97, "Rajasthan gets 59%; fills the IGNP in winter", "Beas, Himachal."),
      d("Pandoh", 77.06, 31.67, "Rajasthan gets 20%", "Beas, Himachal."),
      d("Harike", 74.95, 31.15, "Sutlej and Beas meet; the IGNP starts", "A barrage in Punjab."),
      d("Hussainiwala", 74.56, 30.99, "The Gang canal starts", "Sutlej, Firozpur (Punjab).", true),
      d("Renukaji", 77.43, 30.63, "Dam on the GIRI, 40 MW", "Sirmaur (HP). Centre 90 : states 10.", true),
      d("Lakhwar", 78.0, 30.52, "Yamuna dam of Uttarakhand, 300 MW", "Dehradun. Centre 90 : states 10."),
      d("Hathnikund", 77.58, 30.32, "The Yamuna pipeline to Churu will start here", "A barrage in Haryana, also Tajewala.", true),
    ],
  },
  ercp: {
    label: "Ram Jal Setu",
    short: "Setu",
    mark: "dam",
    zoom: [74.6, 27.55, 78.3, 24.6],
    dots: [
      d("Ramgarh barrage", 76.8, 25.32, "Barrage on the KUL", "Baran."),
      d("Mahalpur", 76.64, 24.99, "Barrage on the PARVATI", "Baran."),
      d("Navnera", 76.07, 25.17, "Barrage on the KALISINDH", "Kota.", true),
      d("Mej", 75.75, 25.35, "Barrage of BUNDI", "On the river of the same name.", true),
      d("Rathod", 76.66, 26.0, "BARRAGE on the BANAS", "Sawai Madhopur."),
      d("Doongri", 76.55, 26.22, "New dam on the Banas, towards Karauli", "Sawai Madhopur and Karauli side."),
      d("Isarda", 76.17, 26.18, "Dam on the Banas, above the other two", "Sawai Madhopur.", true),
      d("Ramgarh dam", 76.0, 27.05, "Old dry dam of JAIPUR, to be filled again", "On the Banganga."),
    ],
  },
  baori: {
    label: "Baoris",
    mark: "site",
    dots: [
      d("Chand baori", 76.6, 27.0, "At ABHANERI", "Dausa."),
      d("Rani ki baori", 75.64, 25.44, "In the CITY OF BAORIS", "Bundi. Also Gulab and Anarkali."),
      d("Trimukhi", 73.72, 24.6, "Has THREE faces", "Udaipur."),
      d("Nau Manzila", 76.38, 27.98, "NINE floors, at Neemrana", "Kotputli-Behror."),
      d("Hadi Rani ki baori", 75.48, 26.02, "At TODARAISINGH", "Tonk."),
      d("Bhoot baori", 73.6, 26.35, "At RANSI village", "Jodhpur."),
      d("Navlakha baori", 73.72, 23.84, "Same name as a lake of Bundi", "Dungarpur."),
      d("Doodh baori", 72.75, 24.72, "Same first name as a talai of Udaipur", "Sirohi. Lahini baori is there too."),
    ],
  },
};

/** Dams, barrages and stepwells on the map, each with a clue quiz. */
export default function ProjectMap({ props }: DiagramProps) {
  return <PlaceMap title="Dams, barrages and baoris" sets={SETS} first={(props?.view as string) ?? "own"} />;
}

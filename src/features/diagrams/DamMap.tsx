import type { DiagramProps } from "./Frame";
import PlaceMap, { dot as d, type Dot, type PlaceSet } from "./PlaceMap";

const DOTS: Record<"dams" | "sangams" | "sites", Dot[]> = {
  dams: [
    d("Mahi Bajaj Sagar", 74.55, 23.62, "LONGEST dam, 3,109 m", "On the Mahi, Banswara."),
    d("Jakham", 74.56, 24.2, "HIGHEST dam, 81 m", "On the Jakham, Pratapgarh, in Sitamata sanctuary."),
    d("Rana Pratap Sagar", 75.58, 24.93, "LARGEST dam by water stored", "On the Chambal, Rawatbhata (Chittorgarh)."),
    d("Kota barrage", 75.86, 25.2, "Chambal dam that makes no power", "Irrigation canals only."),
    d("Bisalpur", 75.47, 25.91, "Largest DRINKING-WATER project, largest concrete dam", "On the Banas, Tonk."),
    d("Panchna", 76.97, 26.6, "Largest EARTHEN dam", "On the Gambhir, Karauli."),
    d("Jawai", 73.15, 25.08, "'Amrit Sarovar of Marwar'", "On the Jawai, Pali. Largest dam of the west."),
    d("Jaswant Sagar", 73.72, 26.12, "Dam on the MAIN Luni", "Pichiyak, Jodhpur."),
    d("Hemawas", 73.38, 25.73, "Dam on the 'chemical river'", "On the Bandi, Pali.", true),
    d("Meja", 74.48, 25.36, "Dam on the Kothari", "Bhilwara."),
    d("Matrikundiya", 74.4, 25.06, "'Haridwar of Mewar'", "On the Banas, Chittorgarh.", true),
    d("Isarda", 76.17, 26.18, "Banas dam below Bisalpur", "Sawai Madhopur. To feed Ramgarh."),
    d("Ramgarh", 76.0, 27.05, "Jaipur's OLD water source", "On the Banganga.", true),
    d("Ajan", 77.48, 27.17, "Feeds Keoladeo bird park", "Bharatpur."),
    d("Som-Kamla-Amba", 73.8, 23.9, "Dam on the Som in Dungarpur", "Mahi system."),
  ],
  sangams: [
    d("Bigod", 74.93, 25.27, "Banas + Berach + Menali", "Bhilwara."),
    d("Rajmahal", 75.28, 25.73, "Banas + Khari + Dai", "Tonk."),
    d("Rameshwar Ghat", 76.74, 25.93, "Chambal + Banas + Seep", "Sawai Madhopur."),
    d("Beneshwar", 74.08, 23.68, "Som + Mahi + Jakham", "Dungarpur. Fair on Magh Purnima."),
    d("Samela", 76.18, 24.63, "Kalisindh + Ahu (two rivers), Gagron fort", "Jhalawar."),
  ],
  sites: [
    d("Kalibangan", 74.13, 29.47, "Old site on the Ghaggar", "Harappan, Hanumangarh."),
    d("Ganeshwar", 75.75, 27.68, "Old site on the Kantli", "Copper age, Sikar.", true),
    d("Bairath", 76.2, 27.36, "Old site on the Banganga", "Mauryan site, Viratnagar."),
    d("Jodhpura", 76.2, 27.78, "Old site on the Sabi", "Near Kotputli."),
    d("Noh", 77.42, 27.15, "Old site on the Ruparel", "Bharatpur."),
    d("Ahar", 73.72, 24.58, "Old site on the Ayad", "Udaipur."),
    d("Gilund", 73.95, 25.1, "Old site on the Banas itself", "Rajsamand."),
    d("Bagor", 74.38, 25.42, "Old site on the Kothari", "Bhilwara."),
    d("Tilwara", 72.1, 25.83, "Old site on the Luni", "Balotra. Mallinath cattle fair."),
  ],
};
const SETS: Record<string, PlaceSet> = {
  dams: { label: "Dams", dots: DOTS.dams, mark: "dam" },
  sangams: { label: "Sangams", dots: DOTS.sangams, mark: "sangam" },
  sites: { label: "Old sites", dots: DOTS.sites, mark: "site" },
};

/** Dams, meeting points and old sites, with a "tap the place" quiz for each. */
export default function DamMap({ props }: DiagramProps) {
  return <PlaceMap title="Dams, sangams and old sites" sets={SETS} first={(props?.view as string) ?? "dams"} />;
}

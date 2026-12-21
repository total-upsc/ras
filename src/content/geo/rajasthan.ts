// Physical regions of Rajasthan on the old-32-district map.
// A district is put in the region that covers most of it - boundaries really
// cut across districts, so the map says "mainly".

export type RegionId = "thar" | "aravalli" | "plain" | "hadoti";

export interface Region {
  id: RegionId;
  name: string;
  origin: "G" | "T";
  era: string;
  partOf: string;
  color: string; // CSS variable
  note: string;
}

export const REGIONS: Record<RegionId, Region> = {
  thar: {
    id: "thar",
    name: "Thar desert (west)",
    origin: "T",
    era: "Tertiary",
    partOf: "Northern Great Plain",
    color: "var(--thar)",
    note: "Old Tethys sea bed, lifted. Sand dunes, salt lakes, marine sediment. Spread further when the Saraswati dried.",
  },
  aravalli: {
    id: "aravalli",
    name: "Aravalli hills",
    origin: "G",
    era: "Pre-Cambrian (oldest)",
    partOf: "Peninsular plateau",
    color: "var(--aravalli)",
    note: "One of the world's oldest fold mountains, worn down. Runs SW → NE. Guru Shikhar 1,722 m (Mt Abu).",
  },
  plain: {
    id: "plain",
    name: "Eastern plain",
    origin: "T",
    era: "Pleistocene (newest)",
    partOf: "Northern Great Plain",
    color: "var(--plain)",
    note: "River alluvium of the Chambal, Banas and Mahi systems - the youngest part of Rajasthan.",
  },
  hadoti: {
    id: "hadoti",
    name: "Hadoti plateau (south-east)",
    origin: "G",
    era: "Cretaceous",
    partOf: "Peninsular plateau",
    color: "var(--hadoti)",
    note: "Part of the Malwa plateau: Vindhyan sandstone + Deccan-trap lava (basalt) → black soil. Kota, Bundi, Baran, Jhalawar.",
  },
};

export const DISTRICT_REGION: Record<string, RegionId> = {
  Jaisalmer: "thar",
  Barmer: "thar",
  Bikaner: "thar",
  Jodhpur: "thar",
  Ganganagar: "thar",
  Hanumangarh: "thar",
  Churu: "thar",
  Nagaur: "thar",
  Jhunjhunun: "thar",
  Sikar: "thar",
  Jalor: "thar",
  Pali: "thar",
  Sirohi: "aravalli",
  Udaipur: "aravalli",
  Rajsamand: "aravalli",
  Ajmer: "aravalli",
  Jaipur: "plain",
  Alwar: "plain",
  Bharatpur: "plain",
  Dhaulpur: "plain",
  Karauli: "plain",
  "Sawai Madhopur": "plain",
  Dausa: "plain",
  Tonk: "plain",
  Bhilwara: "plain",
  Chittaurgarh: "plain",
  Banswara: "plain",
  Dungarpur: "plain",
  Kota: "hadoti",
  Bundi: "hadoti",
  Baran: "hadoti",
  Jhalawar: "hadoti",
};

/** Aravalli crest line, Mt Abu (SW) to Khetri (NE). [lon, lat] */
export const ARAVALLI_LINE: [number, number][] = [
  [72.7, 24.55],
  [73.3, 24.6],
  [73.75, 25.2],
  [74.2, 25.8],
  [74.65, 26.45],
  [75.25, 27.05],
  [75.75, 27.75],
  [76.2, 28.25],
];

export interface Site {
  id: string;
  name: string;
  lon: number;
  lat: number;
  kind: "salt" | "fossil" | "harappan" | "peak";
  note: string;
}

export const PROOF_SITES: Site[] = [
  {
    id: "sambhar",
    name: "Sambhar",
    lon: 75.08,
    lat: 26.92,
    kind: "salt",
    note: "India's largest inland salt lake (Jaipur-Nagaur-Ajmer border). Salt = remains of the old sea bed.",
  },
  { id: "didwana", name: "Didwana", lon: 74.58, lat: 27.38, kind: "salt", note: "Salt lake (Didwana-Kuchaman). Another Tethys remnant." },
  { id: "pachpadra", name: "Pachpadra", lon: 72.08, lat: 25.9, kind: "salt", note: "Salt lake (Balotra / old Barmer) - the southernmost of the four." },
  { id: "lunkaransar", name: "Lunkaransar", lon: 73.0, lat: 28.5, kind: "salt", note: "Salt lake (Bikaner) - the northernmost of the four." },
  {
    id: "akal",
    name: "Akal Wood Fossil Park",
    lon: 70.8,
    lat: 26.75,
    kind: "fossil",
    note: "Jaisalmer. Fossil tree trunks ~180 million years old: this desert was once green and wet.",
  },
  {
    id: "kalibangan",
    name: "Kalibangan",
    lon: 74.13,
    lat: 29.47,
    kind: "harappan",
    note: "Hanumangarh. Harappan town on the Ghaggar - the old Saraswati, now dry.",
  },
  { id: "gurushikhar", name: "Guru Shikhar", lon: 72.78, lat: 24.65, kind: "peak", note: "Highest peak of the Aravalli, 1,722 m (Mt Abu, Sirohi)." },
];

import type { Pt } from "./rivers";

// Approximate courses [lon, lat] of canals and of the northern rivers that fill them.

const SUTLEJ: Pt[] = [
  [78.6, 31.6],
  [77.9, 31.45],
  [77.1, 31.25],
  [76.75, 31.4],
  [76.44, 31.42],
  [76.37, 31.36],
  [76.52, 30.97],
  [76.1, 30.95],
  [75.5, 31.05],
  [74.95, 31.15],
  [74.56, 30.99],
  [74.1, 30.6],
  [73.4, 30.1],
];
const BEAS: Pt[] = [
  [77.18, 32.24],
  [77.13, 31.9],
  [77.06, 31.67],
  [76.6, 31.8],
  [75.95, 31.97],
  [75.62, 32.03],
  [75.38, 31.6],
  [75.15, 31.35],
  [74.95, 31.15],
];
const YAMUNA: Pt[] = [
  [78.45, 31.0],
  [78.0, 30.52],
  [77.7, 30.44],
  [77.58, 30.32],
  [77.3, 29.95],
  [77.12, 29.6],
  [77.15, 29.1],
  [77.2, 28.7],
  [77.31, 28.55],
  [77.5, 28.0],
  [77.65, 27.55],
  [78.0, 27.2],
];
const GIRI: Pt[] = [
  [77.75, 30.95],
  [77.6, 30.75],
  [77.43, 30.63],
  [77.55, 30.5],
  [77.7, 30.44],
];
export const NORTH_RIVERS: Pt[][] = [SUTLEJ, BEAS, YAMUNA, GIRI];

export const IGNP: Pt[] = [
  [74.95, 31.15],
  [74.75, 30.6],
  [74.55, 30.15],
  [74.45, 29.95],
  [74.1, 29.55],
  [73.6, 29.05],
  [73.15, 28.75],
  [72.8, 28.5],
  [72.2, 28.0],
  [71.7, 27.6],
  [71.3, 27.3],
  [70.95, 26.7],
  [70.7, 26.2],
  [70.62, 25.72],
];
export const NARMADA: Pt[] = [
  [73.67, 21.83],
  [73.2, 22.5],
  [72.6, 23.2],
  [72.0, 23.9],
  [71.75, 24.55],
  [71.72, 24.9],
  [71.55, 25.3],
];

export interface Canal {
  name: string;
  pts: Pt[];
  /** more arms of the same canal */
  arms?: Pt[][];
  color: string;
  /** where the name stands on a wide screen */
  tag: Pt;
  side: "start" | "middle" | "end";
  /** what the quiz asks, never with the name in it */
  clue: string;
  note: string;
  planned?: boolean;
}
const TEAL = "#1fa39a";
const LIFT = "#9a62d0";
const GREEN = "#4f9d4a";

export const CANALS: Canal[] = [
  {
    name: "Gang canal",
    pts: [
      [74.56, 30.99],
      [74.35, 30.6],
      [74.05, 30.2],
      [73.88, 29.92],
    ],
    color: "#c8553d",
    tag: [73.9, 30.55],
    side: "end",
    clue: "The FIRST canal, from Hussainiwala",
    note: "Sutlej water, 129 km, for Sri Ganganagar. Maharaja Ganga Singh, 1922-27.",
  },
  {
    name: "Indira Gandhi canal",
    pts: IGNP,
    color: TEAL,
    tag: [72.25, 28.6],
    side: "end",
    clue: "The LONGEST canal, from Harike",
    note: "Sutlej + Beas water, 649 km, for 10 desert districts.",
  },
  {
    name: "Bhakra canal",
    pts: [
      [76.37, 31.36],
      [76.15, 30.75],
      [75.75, 30.15],
      [75.2, 29.75],
      [74.6, 29.55],
    ],
    color: GREEN,
    tag: [76.35, 30.5],
    side: "start",
    clue: "Comes from Nangal to Hanumangarh",
    note: "Sutlej water. Rajasthan's share in the project is 15.2%.",
  },
  {
    name: "Sidhmukh canal",
    pts: [
      [75.38, 30.2],
      [75.45, 29.95],
      [75.4, 29.5],
      [75.17, 29.1],
    ],
    arms: [
      [
        [75.17, 29.1],
        [74.77, 29.18],
      ],
      [
        [75.17, 29.1],
        [75.43, 28.64],
      ],
    ],
    color: LIFT,
    tag: [75.3, 28.74],
    side: "end",
    clue: "RAVI and BEAS water for Nohar and Bhadra",
    note: "European Union money till 1998, then NABARD. Ready in 2002.",
  },
  {
    name: "Yamuna link canal",
    pts: [
      [77.31, 28.55],
      [77.08, 28.15],
      [77.15, 27.78],
      [77.22, 27.6],
    ],
    color: "#4b7be0",
    tag: [76.95, 28.0],
    side: "end",
    clue: "Shared with HARYANA; helps Keoladeo",
    note: "Also called the Gurgaon canal. Ajan dam gets its water too.",
  },
  {
    name: "Bharatpur canal",
    pts: [
      [77.68, 27.85],
      [77.6, 27.5],
      [77.49, 27.2],
    ],
    color: "#d29a2e",
    tag: [77.8, 27.55],
    side: "start",
    clue: "Yamuna water, shared with UTTAR PRADESH",
    note: "Named after the district it helps.",
  },
  {
    name: "Yamuna pipeline",
    pts: [
      [77.58, 30.32],
      [76.7, 29.5],
      [75.9, 28.75],
      [75.2, 28.35],
    ],
    color: "#e07b39",
    tag: [77.0, 29.35],
    side: "start",
    clue: "PLANNED: Hathnikund to Churu, underground",
    note: "Agreement of 29 June 2026. Drinking water for Churu, Sikar and Jhunjhunu.",
    planned: true,
  },
  {
    name: "Narmada canal",
    pts: NARMADA,
    color: "#3f97d6",
    tag: [72.6, 23.55],
    side: "start",
    clue: "Comes from the SOUTH; drip is compulsory",
    note: "Sardar Sarovar dam to Jalore and Barmer, 532 km. Enters at Silu village.",
  },
];

const lift = (n: number, name: string, a: Pt, b: Pt, side: Canal["side"], clue: string, note: string): Canal => ({
  name: `${n} ${name}`,
  pts: [a, b],
  color: LIFT,
  tag: [b[0] + (side === "start" ? 0.08 : 0), b[1] - (side === "start" ? 0.04 : 0.24)],
  side,
  clue,
  note,
});
export const LIFTS: Canal[] = [
  lift(1, "Kumbharam Arya", [74.25, 29.7], [75.1, 28.95], "middle", "Serves the MOST districts", "Old name Sahawa. Hanumangarh, Bikaner, Churu, Jhunjhunu."),
  lift(2, "Kanwarsen", [73.72, 29.16], [74.15, 28.05], "start", "FIRST and LONGEST lift", "Old name Lunkaransar. Bikaner and Sri Ganganagar."),
  lift(3, "Pannalal Barupal", [73.2, 28.78], [73.6, 27.76], "start", "Jayal DEFLUORIDE water project of Nagaur", "Old name Gajner. Bikaner and Nagaur."),
  lift(4, "Tejaji", [72.95, 28.6], [73.1, 28.22], "middle", "The SHORTEST lift, only in Bikaner", "Old name Bangadsar."),
  lift(5, "Karni Singh", [72.5, 28.25], [72.95, 27.55], "start", "Old name KOLAYAT", "Bikaner and Jodhpur."),
  lift(6, "Guru Jambheshwar", [72.05, 27.88], [72.5, 27.2], "start", "Old name PHALODI", "Jodhpur, Jaisalmer and Bikaner."),
  lift(7, "Jai Narayan Vyas", [71.6, 27.52], [71.95, 26.9], "start", "Old name POKARAN; the last lift in the south", "Jodhpur and Jaisalmer."),
];
const branch = (name: string, a: Pt, b: Pt, side: Canal["side"], clue: string, note: string): Canal => ({
  name,
  pts: [a, b],
  color: GREEN,
  tag: [b[0] + (side === "start" ? 0.08 : -0.08), b[1] - 0.03],
  side,
  clue,
  note,
});
export const BRANCHES: Canal[] = [
  branch("Rawatsar", [74.2, 29.66], [74.5, 29.25], "start", "The ONLY branch on the LEFT", "Hanumangarh."),
  branch("Suratgarh", [74.0, 29.45], [73.7, 29.72], "end", "First branch on the right side", "Sri Ganganagar."),
  branch("Anupgarh", [73.6, 29.05], [73.2, 29.38], "end", "Named after a border town of Sri Ganganagar", "Sri Ganganagar."),
  branch("Pugal", [72.9, 28.58], [72.6, 28.88], "end", "Named after the town where Phase I ends", "Bikaner."),
  branch("Dantor", [72.55, 28.29], [72.22, 28.5], "end", "The middle one of Bikaner's three", "Bikaner has Pugal, Dantor and Birsalpur."),
  branch("Birsalpur", [72.25, 28.04], [71.9, 28.22], "end", "The last branch that is only in Bikaner", "Bikaner."),
  branch("Charanwala", [71.95, 27.8], [71.55, 27.97], "end", "Shared by BIKANER and JAISALMER", "The seventh branch."),
  branch("Shaheed Birbal", [71.6, 27.52], [71.15, 27.68], "end", "Named after a SHAHEED (martyr)", "Jaisalmer."),
  branch("Sagarmal Gopa", [71.33, 27.32], [70.8, 27.37], "end", "Named after a freedom fighter of Jaisalmer; the last one", "Jaisalmer."),
];

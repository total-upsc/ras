import type { DiagramProps } from "./Frame";
import PlaceMap, { dot as d, type Dot, type PlaceSet } from "./PlaceMap";

const SALT = "#d1604d";
const FRESH = "#3f97d6";
const NLCP = "#4fae7b";
const paint = (color: string, dots: Dot[]) => dots.map((x) => ({ ...x, color }));

const salt = paint(SALT, [
  d("Sambhar", 75.15, 26.86, "Largest salt lake", "Jaipur. Five rivers, no way out."),
  d("Nawan", 74.98, 27.04, "First salt lake north-west of the biggest one", "Didwana-Kuchaman.", true),
  d("Kuchaman", 74.8, 27.2, "Salt lake with half of a district's name (second half)", "Didwana-Kuchaman.", true),
  d("Didwana", 74.55, 27.42, "Sodium sulphate; State Chemical Works", "Glass, paper and leather.", true),
  d("Tal Chhapar", 74.44, 27.8, "Salt lake of Churu, near the blackbuck", "End of the line of salt.", true),
  d("Rewasa", 75.2, 27.42, "Salt lake in the SOUTH of Sikar", "Sikar has two salt lakes."),
  d("Kachor", 75.15, 27.7, "Salt lake in the NORTH of Sikar", "Sikar has two salt lakes."),
  d("Degana", 74.32, 26.9, "Salt lake of Nagaur", "Nagaur.", true),
  d("Lunkaransar", 73.75, 28.5, "Salt lake of Bikaner", "The most northern of the twelve."),
  d("Phalodi", 72.36, 27.13, "Salt lake in Khichan's district", "Phalodi."),
  d("Kanod", 71.15, 27.02, "Salt lake of Jaisalmer", "Also Kavod. The most western."),
  d("Pachpadra", 72.25, 25.93, "Best salt: 98% NaCl", "Balotra. Kharwal caste, Morli bush."),
]);
const fresh = paint(FRESH, [
  d("Jaisamand", 74.0, 24.23, "Largest ARTIFICIAL fresh lake, 7 islands", "Salumbar. Jai Singh, on the Gomti."),
  d("Udaipur lakes", 73.68, 24.57, "City of Lakes", "Pichola, Fateh Sagar, Badi, Udaisagar and more.", true),
  d("Rajsamand", 73.88, 25.07, "FIRST famine-relief lake", "Raj Singh. Raj Prashasti on 25 slabs."),
  d("Nakki", 72.71, 24.6, "HIGHEST and deepest", "Mount Abu, Sirohi."),
  d("Pushkar", 74.45, 26.56, "Largest NATURAL fresh lake, Brahma temple", "Ajmer. 52 ghats.", true),
  d("Anasagar", 74.72, 26.52, "Arnoraj's lake with Shah Jahan's Barahdari", "Ajmer, 1137."),
  d("Varun Sagar", 74.58, 26.3, "Old name Foy Sagar", "Ajmer. Second famine-relief lake."),
  d("Mansagar, Mavtha", 75.84, 26.95, "Jal Mahal and Kesar Kyari", "Jaipur and Amer."),
  d("Siliserh", 76.53, 27.53, "'Nandan Kanan', near Sariska", "Alwar. Ramsar site 2025."),
  d("Kaylana", 72.97, 26.3, "Filled by the Rajiv Gandhi lift canal", "Jodhpur. Sir Pratap Singh, 1872."),
  d("Kolayat", 72.88, 27.8, "Kapil Muni's lake, 52 ghats", "Bikaner. Charans stay away.", true),
  d("Gajner", 73.15, 28.0, "'Clear mirror of water'", "Bikaner. Ganga Singh."),
  d("Ramgarh", 76.62, 25.33, "Made by a METEOR", "Baran. State geo-heritage site."),
]);
const other = paint(FRESH, [
  d("Balsamand", 73.02, 26.36, "Lake of Jodhpur (not Kaylana)", "Jodhpur."),
  d("Sardar Samand", 73.25, 25.85, "Lake of Pali", "Pali."),
  d("Nand Samand", 73.78, 24.95, "Lifeline of Rajsamand, on the Banas", "Rajsamand.", true),
  d("Anup Sagar", 73.31, 28.02, "Lake of Bikaner city", "Sur Sagar is there too."),
  d("Talwara", 74.45, 29.45, "Lake of Hanumangarh", "Hanumangarh."),
  d("Talab Shahi", 77.6, 26.62, "Lake of Dholpur", "Ram Sagar is there too.", true),
  d("Gadisar", 70.9, 26.93, "Lake of Jaisalmer, now joined to IGNP", "Amar Sagar and Bujh are there too."),
  d("Anand Sagar", 74.46, 23.55, "Bai talab, lake of Banswara", "Dailab is there too."),
  d("Jait Sagar", 75.64, 25.48, "Lake of Bundi", "Navlakha lake and Kanak Sagar are there too.", true),
  d("Kishore Sagar", 75.85, 25.15, "Lake of Kota", "Kota."),
  d("Gaib Sagar", 73.72, 23.84, "Edward Sagar, lake of Dungarpur", "Dungarpur.", true),
  d("Moti lake", 77.45, 27.2, "Lake of Bharatpur, gives fertiliser", "Bharatpur.", true),
  d("Jaisamand dam", 76.65, 27.48, "A DAM of Alwar, same name as a big lake", "The lake is in Salumbar.", true),
  d("Kadla", 76.15, 24.55, "Mansarovar of Jhalawar", "Another Mansarovar is in Sawai Madhopur."),
]);
const ramsar = [
  ...paint(SALT, [
    d("Keoladeo", 77.52, 27.16, "FIRST Ramsar site, 1981", "Bharatpur. UNESCO natural site.", true),
    d("Sambhar", 75.08, 26.98, "Ramsar site of 1990", "Flamingo and salt.", true),
    d("Khichan", 72.41, 27.14, "KURJA cranes, 2025", "Phalodi. Listed 19 Feb 2025."),
    d("Menar", 74.15, 24.65, "'Bird village', 2025", "Udaipur. Listed 19 Feb 2025."),
    d("Siliserh", 76.53, 27.53, "Lake beside Sariska, 2025", "Alwar. Listed 7 Jul 2025.", true),
  ]),
  ...paint(NLCP, [
    d("Mansagar", 75.87, 26.88, "NLCP lake of Jaipur", "M in MAP FPN."),
    d("Pushkar, Anasagar", 74.6, 26.49, "Two NLCP lakes of Ajmer", "P and A in MAP FPN."),
    d("Pichola, Fateh Sagar", 73.68, 24.5, "Two NLCP lakes of Udaipur", "P and F in MAP FPN.", true),
    d("Nakki", 72.71, 24.6, "NLCP lake of Mount Abu", "N in MAP FPN."),
  ]),
];
const SETS: Record<string, PlaceSet> = {
  both: {
    label: "Salt + fresh",
    short: "All",
    dots: [...salt, ...fresh],
    mark: "lake",
    aravalli: true,
    key: [
      ["Salt", SALT],
      ["Fresh", FRESH],
      ["Aravalli", "var(--aravalli)"],
    ],
  },
  salt: { label: "Salt", dots: salt, mark: "lake", zoom: [70.4, 29.1, 76.4, 25.3], aravalli: true },
  fresh: { label: "Fresh", dots: fresh, mark: "lake", aravalli: true },
  other: { label: "Other", dots: other, mark: "lake" },
  ramsar: {
    label: "Ramsar + NLCP",
    short: "Ramsar",
    dots: ramsar,
    mark: "lake",
    key: [
      ["Ramsar site", SALT],
      ["NLCP lake", NLCP],
    ],
  },
};

/** Salt, fresh, smaller and protected lakes of Rajasthan, each with a clue quiz. */
export default function LakeMap({ props }: DiagramProps) {
  return <PlaceMap title="Lakes of Rajasthan" sets={SETS} first={(props?.view as string) ?? "both"} />;
}

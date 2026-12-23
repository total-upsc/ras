import { IGNP, NARMADA } from "./canals";
import { RIVER_LINES, type RiverSystem } from "./rivers.generated";

export { RIVER_LINES, type RiverSystem };
export type Pt = [number, number];

export const SYSTEMS: Record<RiverSystem, { name: string; color: string; share: string; end: string }> = {
  AS: { name: "Arabian Sea", color: "#d9772b", share: "17%", end: "the Arabian Sea" },
  IN: { name: "Inland", color: "#a8892c", share: "60%", end: "sand or a lake" },
  BB: { name: "Bay of Bengal", color: "#2f86c7", share: "23%", end: "the Bay of Bengal" },
};

/** The river each one joins. Rivers not listed end on their own (see FINAL). */
export const INTO: Record<string, string> = {
  "Saraswati (Pushkar)": "Luni",
  Jojari: "Luni",
  Guhiya: "Luni",
  Bandi: "Luni",
  "Lilri / Likadi": "Luni",
  Mithadi: "Luni",
  Sukadi: "Luni",
  Jawai: "Luni",
  "Khari (Sirohi)": "Jawai",
  Sagi: "Luni",
  Sukli: "West Banas",
  Sipu: "West Banas",
  Wakal: "Sabarmati",
  Sei: "Sabarmati",
  Hathmati: "Sabarmati",
  Meshwo: "Sabarmati",
  Vatrak: "Sabarmati",
  Som: "Mahi",
  Jakham: "Som",
  "Erav / Eru": "Mahi",
  Chap: "Mahi",
  Anas: "Mahi",
  Moren: "Mahi",
  Banas: "Chambal",
  Parvati: "Chambal",
  Kalisindh: "Chambal",
  Ahu: "Kalisindh",
  Parwan: "Kalisindh",
  Newaj: "Kalisindh",
  Brahmani: "Chambal",
  Gunjali: "Chambal",
  Mej: "Chambal",
  Chakan: "Chambal",
  Seep: "Chambal",
  Kunu: "Chambal",
  Berach: "Banas",
  Gambhiri: "Berach",
  Kothari: "Banas",
  Khari: "Banas",
  Dai: "Banas",
  Menali: "Banas",
  Mashi: "Banas",
  Morel: "Banas",
  Kalisil: "Banas",
  Galwa: "Banas",
  "Parvati II": "Gambhir",
};

export const FINAL: Record<string, string> = {
  Luni: "the Rann of Kutch",
  "West Banas": "the Little Rann of Kutch",
  Sabarmati: "the Gulf of Khambhat",
  Mahi: "the Gulf of Khambhat",
  Chambal: "the Yamuna, then the Ganga",
  Gambhir: "the Yamuna, then the Ganga",
  Ghaggar: "the sand, near Fort Abbas at the furthest",
  Kantli: "the sand at the Churu border",
  Sabi: "the Gurgaon plain",
  Banganga: "a dry bed, before the Yamuna",
  Ruparel: "Bharatpur",
  Kakni: "Buj lake",
  Mendha: "Sambhar lake",
  Rupangarh: "Sambhar lake",
  "Khari (Nagaur)": "Sambhar lake",
  Khandel: "Sambhar lake",
  Turatmati: "Sambhar lake",
};

export type StopKind = "origin" | "town" | "dam" | "sangam" | "fall" | "site" | "lake" | "end";
export interface Stop {
  kind: StopKind;
  at: Pt;
  name: string;
  text: string;
}
const s = (kind: StopKind, lon: number, lat: number, name: string, text: string): Stop => ({ kind, at: [lon, lat], name, text });

export interface Journey {
  title: string;
  /** rivers drawn thick (the first one is travelled) */
  main: string[];
  /** a canal: its own line and colour in place of a river */
  line?: Pt[];
  color?: string;
  /** [name, note] of side rivers */
  tribs: [string, string][];
  stops: Stop[];
}

export const JOURNEYS: Record<string, Journey> = {
  ignp: {
    title: "Indira Gandhi canal: Harike to Gadra Road",
    main: [],
    line: IGNP,
    color: "#1fa39a",
    tribs: [],
    stops: [
      s("dam", 74.95, 31.15, "Harike barrage", "SUTLEJ and BEAS meet here, in Punjab. The FEEDER starts: 204 km that only carry water."),
      s("town", 74.45, 29.95, "Masitawali", "Hanumangarh. The feeder ends, the MAIN CANAL starts: 445 km."),
      s("town", 73.15, 28.75, "Bikaner side", "The district helped the MOST. Lifts go left, branches go right."),
      s("town", 72.8, 28.5, "Pugal", "PHASE I ends here: 204 + 189 = 393 km."),
      s("town", 71.3, 27.3, "Mohangarh", "Jaisalmer. PHASE II ends: 256 km. The main canal is over."),
      s("end", 70.62, 25.72, "Gadra Road", "Barmer. End of the BABA RAMDEV sub-branch, 165 km from Mohangarh."),
    ],
  },
  narmada: {
    title: "Narmada canal: Sardar Sarovar to Barmer",
    main: [],
    line: NARMADA,
    color: "#3f97d6",
    tribs: [],
    stops: [
      s("dam", 73.67, 21.83, "Sardar Sarovar", "The dam on the Narmada in Gujarat. 458 km to go before Rajasthan."),
      s("town", 72.6, 23.2, "Gujarat", "The canal crosses the Mahi and the Sabarmati on its way north."),
      s("town", 71.75, 24.55, "Silu village", "Enters Rajasthan near Sanchore, JALORE. Narmadeshwar temple. Water came in 2008."),
      s("town", 71.72, 24.9, "Sanchore side", "Sanchore and Bhadreda lifts. DRIP and SPRINKLER are compulsory."),
      s("end", 71.55, 25.3, "Barmer", "Panoria lift. 74 km in Rajasthan, 532 km in all."),
    ],
  },
  luni: {
    title: "Luni: Ajmer to the Rann of Kutch",
    main: ["Luni"],
    tribs: [
      ["Saraswati (Pushkar)", "comes from Pushkar; after this meeting the river is called LUNI"],
      ["Jojari", "the only RIGHT-bank tributary, from Pondlu hills (Nagaur)"],
      ["Guhiya", "left bank"],
      ["Bandi", "left bank; the 'chemical river' of Pali; Hemawas dam"],
      ["Lilri / Likadi", "left bank"],
      ["Mithadi", "left bank"],
      ["Sukadi", "left bank; Bankli dam (Jalore)"],
      ["Jawai", "left bank, from Gorya hills; the famous Jawai dam"],
      ["Khari (Sirohi)", "from Shergaon hills, Sirohi; meets the Jawai"],
      ["Sagi", "left bank, the last one"],
    ],
    stops: [
      s("origin", 74.62, 26.47, "Naag hills, Ajmer", "Born here as the SAGARMATI."),
      s("sangam", 74.42, 26.43, "Govindgarh", "Meets the Saraswati from Pushkar. Now its name is LUNI."),
      s("dam", 73.72, 26.12, "Jaswant Sagar", "Pichiyak dam at Bilara (Jodhpur), on the main Luni."),
      s("dam", 73.15, 25.08, "Jawai dam", "On the Jawai at Sumerpur (Pali). 'Amrit Sarovar of Marwar', largest dam of the west. The Sei tunnel feeds it."),
      s("town", 72.24, 25.8, "Balotra", "SWEET till here, SALINE after here. Often flooded by the Luni."),
      s("site", 72.1, 25.83, "Tilwara", "Old site and the Mallinath cattle fair."),
      s("end", 71.2, 24.4, "Rann of Kutch", "Spreads out in the Rann in Gujarat. 495 km done, ~330-350 of them in Rajasthan."),
    ],
  },
  wbanas: {
    title: "West Banas: Sirohi to the Little Rann",
    main: ["West Banas"],
    tribs: [
      ["Sukli", "joins here, not the Luni (that is SUKADI)"],
      ["Sipu", "joins in Gujarat; do not mix it with SEEP of the Chambal"],
    ],
    stops: [
      s("origin", 72.95, 24.75, "Naya Sanwara hills", "Starts in Sirohi, close to Mt Abu."),
      s("town", 72.78, 24.48, "Abu Road", "The town on the river. Mt Abu is up on the hill."),
      s("town", 72.15, 24.24, "Deesa, Gujarat", "Only ~50 of its 266 km are in Rajasthan."),
      s("end", 71.55, 23.82, "Little Rann of Kutch", "Ends here. The LUNI ends in the bigger Rann."),
    ],
  },
  sabarmati: {
    title: "Sabarmati: Udaipur to the Gulf of Khambhat",
    main: ["Sabarmati"],
    tribs: [
      ["Wakal", "with the Mansi; the MANSI-WAKAL tunnel (longest) gives Udaipur water"],
      ["Sei", "the SEI tunnel (first) sends its water to the Jawai dam"],
      ["Hathmati", "from the Gujarat side"],
      ["Meshwo", "from the Dungarpur side"],
      ["Vatrak", "from the Dungarpur side"],
    ],
    stops: [
      s("origin", 73.22, 24.42, "Padrara hills", "Starts in Kotra, Udaipur. Only ~45 km in Rajasthan."),
      s("dam", 73.3, 24.48, "Sei dam", "Its tunnel carries water through the hills to the Jawai dam in Pali: the FIRST water tunnel."),
      s("town", 72.63, 23.22, "Gandhinagar", "Capital of Gujarat, on its bank."),
      s("town", 72.57, 23.02, "Ahmedabad", "Sabarmati ashram and India's first riverfront."),
      s("end", 72.28, 22.25, "Gulf of Khambhat", "416 km from the source."),
    ],
  },
  mahi: {
    title: "Mahi: the inverted U",
    main: ["Mahi"],
    tribs: [
      ["Som", "meets the Mahi at Beneshwar; Som-Kagdar and Som-Kamla-Amba dams"],
      ["Jakham", "joins at Beneshwar; Jakham dam is the HIGHEST (81 m)"],
      ["Erav / Eru", "from Pratapgarh"],
      ["Chap", "from the south of Banswara"],
      ["Anas", "from MP, with the Haran"],
      ["Moren", "from Dungarpur; MOREL is a Banas tributary"],
    ],
    stops: [
      s("origin", 74.973, 22.73, "Mehad lake, Dhar", "Amjhera hills of the VINDHYAS, Madhya Pradesh."),
      s("town", 74.73, 23.3, "Khandu, Banswara", "Enters Rajasthan from the SOUTH."),
      s(
        "dam",
        74.55,
        23.62,
        "Mahi Bajaj Sagar",
        "LONGEST dam, 3,109 m. Its islands give Banswara the name 'City of 100 islands'. It has already cut the Tropic once.",
      ),
      s("sangam", 74.08, 23.68, "Beneshwar", "Som + Mahi + Jakham. 'Kumbh of the tribes' on Magh Purnima."),
      s("dam", 73.82, 23.29, "Kadana, Gujarat", "It has cut the Tropic a SECOND time. The backwater reaches Dungarpur."),
      s("end", 72.907, 22.279, "Gulf of Khambhat", "576 km done, 171 of them in Rajasthan."),
    ],
  },
  ghaggar: {
    title: "Ghaggar: the old Saraswati",
    main: ["Ghaggar"],
    tribs: [],
    stops: [
      s("origin", 76.95, 30.78, "Kalka hills", "SHIVALIK, the lowest Himalayan range. No glacier, so it is seasonal."),
      s("town", 74.62, 29.6, "Talwara, Tibbi", "Enters Rajasthan in Hanumangarh. Its dry bed is called NALI."),
      s("site", 74.13, 29.47, "Kalibangan", "Harappan city on its bank."),
      s("town", 73.9, 29.33, "Suratgarh", "Usually dies in the sand around here."),
      s("town", 73.2, 29.2, "Anupgarh", "Reached only in a good flood."),
      s("end", 72.85, 29.18, "Fort Abbas, Pakistan", "The furthest point, in a very big flood. The bed is called HAKRA here."),
    ],
  },
  kantli: {
    title: "Kantli: river of Torawati",
    main: ["Kantli"],
    tribs: [],
    stops: [
      s("origin", 75.5, 27.55, "Khandela hills, Sikar", "Starts here and flows NORTH."),
      s("site", 75.75, 27.68, "Ganeshwar", "Copper-age site in Sikar."),
      s("site", 75.72, 28.04, "Sunari", "Old site near Khetri, Jhunjhunu."),
      s("end", 75.18, 28.55, "Churu border", "Dies in the sand after ~100 km: longest inland river WHOLLY in Rajasthan."),
    ],
  },
  sabi: {
    title: "Sabi (Sahibi): towards Delhi",
    main: ["Sabi"],
    tribs: [],
    stops: [
      s("origin", 75.85, 27.35, "Sewar hills, Jaipur", "Flows NORTH-EAST from here."),
      s("site", 76.1, 27.55, "Jodhpura", "Old site near Kotputli."),
      s("town", 76.37, 27.88, "Behror", "Crosses to the Alwar side; causes floods there."),
      s("end", 77.0, 28.55, "Gurgaon plain", "Ends near Najafgarh. The only river of Rajasthan to do so."),
    ],
  },
  banganga: {
    title: "Banganga: Arjun ki Ganga",
    main: ["Banganga"],
    tribs: [["Gambhir", "a separate river; its Panchna dam sends water to Ajan dam"]],
    stops: [
      s("origin", 76.18, 27.45, "Bairath hills", "Viratnagar. Legend: Arjun's arrow (baan) brought it out. BAIRATH, a Mauryan site, is here."),
      s("dam", 76.0, 27.05, "Ramgarh dam", "Jaipur's old water source. The plan is to refill it from Isarda."),
      s("town", 76.33, 26.98, "Dausa", "The river turns east through Dausa district."),
      s("dam", 77.48, 27.17, "Ajan dam, Bharatpur", "Feeds KEOLADEO bird park."),
      s("end", 77.98, 27.05, "Dries up", "It once met the Yamuna. Now it does not reach: the BEHEADED river."),
    ],
  },
  ruparel: {
    title: "Ruparel: Alwar to Bharatpur",
    main: ["Ruparel"],
    tribs: [],
    stops: [
      s("origin", 76.35, 27.3, "Udaynath hills", "Thanagazi, Alwar."),
      s("dam", 77.05, 27.55, "Sikri dam", "In Deeg district."),
      s("town", 77.25, 27.47, "Deeg", "The river turns south."),
      s("lake", 77.49, 27.22, "Moti Jheel", "'LIFELINE OF BHARATPUR'. It fed the SUJAN GANGA moat of Lohagarh fort."),
    ],
  },
  sambhar: {
    title: "Five rivers of Sambhar lake",
    main: ["Mendha", "Rupangarh", "Khari (Nagaur)", "Khandel", "Turatmati"],
    tribs: [],
    stops: [
      s("origin", 75.95, 27.32, "Mendha", "From the Manoharpur hills (Jaipur). Brings much of the salt."),
      s("origin", 75.4, 27.42, "Khandel", "From the Sikar side."),
      s("origin", 74.68, 27.25, "Khari", "From the Nagaur side."),
      s("origin", 74.78, 26.85, "Turatmati", "From the Didwana-Kuchaman side."),
      s("origin", 74.85, 26.55, "Rupangarh", "From the Kishangarh side (Ajmer)."),
      s("lake", 75.12, 26.95, "Sambhar lake", "All five flow IN: the centripetal pattern."),
    ],
  },
  chambal: {
    title: "Chambal: flows all 12 months",
    main: ["Chambal"],
    tribs: [
      ["Banas", "LEFT bank, the longest tributary; meets at Rameshwar Ghat"],
      ["Mej", "LEFT bank, from Bundi"],
      ["Brahmani", "LEFT bank, near Bhainsrorgarh"],
      ["Gunjali", "LEFT bank"],
      ["Chakan", "LEFT bank"],
      ["Kalisindh", "RIGHT bank, the longest on that side, from MP"],
      ["Ahu", "meets the Kalisindh at SAMELA, by Gagron fort"],
      ["Parwan", "RIGHT side, joins the Kalisindh"],
      ["Newaj", "RIGHT side, from MP"],
      ["Parvati", "RIGHT bank, from MP"],
      ["Seep", "RIGHT bank; third river of Rameshwar Ghat"],
      ["Kunu", "RIGHT bank, from MP"],
    ],
    stops: [
      s("origin", 75.667, 22.473, "Janapav hill, Mhow", "In the VINDHYAS near Indore, MP."),
      s("dam", 75.55, 24.7, "Gandhi Sagar", "First dam, in MADHYA PRADESH. Then it enters Rajasthan at CHAURASIGARH (Chittorgarh)."),
      s("fall", 75.6, 24.85, "Chuliya fall", "HIGHEST waterfall, 18 m, near Bhainsrorgarh."),
      s("dam", 75.58, 24.93, "Rana Pratap Sagar", "At Rawatbhata. LARGEST dam of Rajasthan by water stored."),
      s("dam", 75.86, 25.2, "Kota", "After Jawahar Sagar comes KOTA BARRAGE. Also the hanging bridge and the riverfront."),
      s("sangam", 76.74, 25.93, "Rameshwar Ghat", "TRIVENI: Chambal + Banas + Seep, Sawai Madhopur."),
      s("town", 77.88, 26.7, "Dholpur", "Below here are the ravines of the DANG. It is the Rajasthan-MP border; gharial and dolphin live here."),
      s("end", 79.245, 26.502, "Yamuna, Etawah", "1,051 km done, 322 of them in Rajasthan."),
    ],
  },
  banas: {
    title: "Banas: 512 km, all in Rajasthan",
    main: ["Banas"],
    tribs: [
      ["Berach", "longest from the RIGHT side; meets at Bigod"],
      ["Kothari", "Meja dam and the old site BAGOR are on it"],
      ["Khari", "the longest tributary; meets at Rajmahal"],
      ["Dai", "from Ajmer; meets at Rajmahal"],
      ["Menali", "third river of Bigod"],
      ["Mashi", "from the Kishangarh side"],
      ["Morel", "from the Jaipur-Dausa side; MOREN is a Mahi tributary"],
      ["Kalisil", "from Karauli; KALISINDH goes to the Chambal"],
      ["Galwa", "small, in Tonk"],
    ],
    stops: [
      s("origin", 73.542, 24.867, "Khamnor hills", "Rajsamand, near Kumbhalgarh."),
      s("dam", 73.8, 24.97, "Nandsamand", "First dam, near the source."),
      s("site", 73.95, 25.1, "Gilund", "Old site on the Banas."),
      s("dam", 74.5, 25.2, "Matrikundiya", "Chittorgarh. 'Haridwar of Mewar'."),
      s("sangam", 74.93, 25.27, "Bigod", "TRIVENI 1: Banas + Berach + Menali, Bhilwara."),
      s("sangam", 75.28, 25.73, "Rajmahal", "TRIVENI 2: Banas + Khari + Dai, Tonk."),
      s("dam", 75.47, 25.91, "Bisalpur", "Largest drinking-water project, largest concrete dam, first conservation reserve."),
      s("dam", 76.17, 26.18, "Isarda", "Water for Jaipur and Dausa."),
      s("sangam", 76.74, 25.926, "Rameshwar Ghat", "TRIVENI 3: joins the CHAMBAL with the Seep."),
    ],
  },
  berach: {
    title: "Berach: starts as the Ayad",
    main: ["Berach"],
    tribs: [
      ["Gambhiri", "from MP; meets below Chittorgarh fort"],
      ["Banas", "the river it joins, at Bigod"],
    ],
    stops: [
      s("origin", 73.53, 24.8, "Gogunda hills", "Udaipur. Here its name is AYAD."),
      s("site", 73.72, 24.59, "Ahar", "Copper-age site on the Ayad, in Udaipur."),
      s("lake", 73.86, 24.58, "Udaisagar", "Goes in as AYAD, comes out as BERACH."),
      s("sangam", 74.63, 24.88, "Chittorgarh fort", "The Gambhiri joins here."),
      s("sangam", 74.93, 25.27, "Bigod", "Joins the Banas. 157 km done."),
    ],
  },
  gambhir: {
    title: "Gambhir: Karauli to the Yamuna",
    main: ["Gambhir"],
    tribs: [
      ["Parvati II", "from the Karauli-Dholpur side; the other Parvati goes to the Chambal"],
      ["Banganga", "a separate inland river"],
    ],
    stops: [
      s("origin", 76.75, 26.35, "Sapotra hills", "Karauli."),
      s("dam", 76.97, 26.63, "Panchna dam", "FIVE streams meet: largest EARTHEN dam. Water goes on to Ajan dam and Keoladeo."),
      s("town", 77.29, 26.92, "Bayana", "In Bharatpur district."),
      s("end", 78.44, 27.0, "Yamuna, UP", "288 km done."),
    ],
  },
};

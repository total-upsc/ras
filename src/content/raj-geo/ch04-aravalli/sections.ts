import type { Section } from "@/domain/types";

// Chapter 4 - Aravalli, Eastern Plain and Hadoti Plateau (F6 Lec 13-20).

export const sections: Section[] = [
  {
    id: "big-picture",
    title: "The whole chapter in two lines",
    blocks: [
      {
        type: "callout",
        tone: "key",
        title: "If you remember nothing else",
        text: "ARAVALLI = India's oldest folded, now residual mountain (Pre-Cambrian), 692 km long (550 km = 80% in Rajasthan), running SW → NE from Khedbrahma (Gujarat) to the Raisina hills (Delhi); highest peak Guru Shikhar 1,722 m. East of it lie the river-made EASTERN PLAIN (Mahi, Banas-Banganga, Chambal) and the lava-and-sandstone HADOTI PLATEAU, cut off by the Great Boundary Fault.",
      },
      {
        type: "table",
        title: "Number card - learn these first",
        head: ["Fact", "Value", "Fact", "Value"],
        rows: [
          ["Aravalli length", "692 km (Raj 550 km, ~80%)", "Average height", "930 m"],
          ["Highest peak", "Guru Shikhar 1,722 m (Sirohi)", "Highest plateau", "Uriya 1,360 m (Sirohi)"],
          ["North Aravalli top", "Raghunathgarh 1,055 m (Sikar)", "Central top", "Todgarh 934 m (Beawar)"],
          ["Mewar Aravalli top", "Jarga 1,431 m (Udaipur)", "Taragarh", "873 m (Ajmer)"],
          ["Bundi hills", "96 km", "Mukundra hills", "120 km"],
          ["Aravalli area / people", "9% / 10%", "Plain area / people", "23% / 39%"],
        ],
      },
    ],
  },
  {
    id: "aravalli-basics",
    title: "Aravalli: oldest, folded, residual",
    blocks: [
      { type: "diagram", diagram: "fold-wear", caption: "Drag through time: flat layers, a high fold mountain, then today's worn-down hills." },
      {
        type: "table",
        title: "Three words, three different questions",
        head: ["Word", "What it tells", "Aravalli"],
        rows: [
          ["OLDEST", "Formation PERIOD", "Pre-Cambrian - oldest fold mountain of India, one of the oldest in the world"],
          ["FOLDED", "Formation PROCESS", "Rock layers squeezed and folded by plate movement"],
          ["RESIDUAL", "State TODAY", "Worn down by erosion for crores of years into low, rounded relict hills"],
        ],
      },
      {
        type: "points",
        items: [
          "LENGTH: 692 km in all; 550 km (~80%) in Rajasthan. Average height 930 m.",
          "START Khedbrahma (Palanpur side, Gujarat) → END Raisina hills (Rashtrapati Bhavan, Delhi).",
          "DIRECTION: south-west → north-east. In Vastu words: NAIRITYA (SW) → ISHAN (NE).",
          "WIDTH increases from Delhi towards Gujarat: widest and highest in the SOUTH (Udaipur-Sirohi), narrow and broken in the north.",
          "Compare: the HIMALAYA is young, high and sharp (newest folds). The Aravalli is old, low and rounded.",
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Metres, not kilometres",
        text: "Average height is 930 m, Todgarh 934 m, Taragarh 873 m. For age write 'Pre-Cambrian', not a single number of years.",
      },
    ],
  },
  {
    id: "three-parts",
    title: "Three parts of the Aravalli and their peaks",
    blocks: [
      { type: "diagram", diagram: "aravalli-map", caption: "Peaks layer. Tap a dot, then try the quiz.", props: { layer: "peaks" } },
      {
        type: "table",
        head: ["Part", "Where", "Highest"],
        rows: [
          ["NORTHERN", "Jaipur, Jhunjhunu, Sikar (+ Alwar)", "Raghunathgarh 1,055 m (Sikar)"],
          ["CENTRAL = MERWARA hills", "Ajmer, Beawar, part of Tonk", "Todgarh 934 m (Beawar); then Taragarh 873 m (Ajmer)"],
          ["SOUTHERN", "Sirohi, Udaipur, Rajsamand - widest, highest", "Guru Shikhar 1,722 m (Sirohi)"],
        ],
      },
      {
        type: "points",
        items: [
          "The southern part has 2 sub-parts: ABU ARAVALLI (Sirohi-Pali; Guru Shikhar) and MEWAR ARAVALLI (Udaipur, Rajsamand, Dungarpur; highest JARGA 1,431 m, on the Bhorat plateau).",
          "Guru Shikhar: 1,722 m natural height; 1,727 m if the temple top is counted.",
        ],
      },
      { type: "diagram", diagram: "peak-chart", caption: "See the heights, then play 'put in order'." },
      {
        type: "mnemonic",
        title: "Guru Ser Dil Jarga Achal",
        text: "Guru Shikhar 1,722 > Ser 1,597 > Dilwara 1,442 > Jarga 1,431 > Achalgarh 1,380.",
        expand: [
          "All five are in SIROHI except JARGA (Udaipur).",
          "Next: Kumbhalgarh 1,224 (Rajsamand) > Raghunathgarh 1,055 (Sikar) > Todgarh 934 > Taragarh 873 > Nag hills 795.",
        ],
      },
    ],
  },
  {
    id: "plateaus",
    title: "Plateaus of the Aravalli and the Abu block",
    blocks: [
      { type: "diagram", diagram: "aravalli-map", caption: "Plateaus layer.", props: { layer: "plateaus" } },
      {
        type: "table",
        head: ["Plateau", "Where", "Remember"],
        rows: [
          ["URIYA 1,360 m", "Sirohi, just below Guru Shikhar", "HIGHEST plateau of Rajasthan"],
          ["BHORAT 1,225 m", "Kumbhalgarh (Rajsamand) to Gogunda (Udaipur)", "Jarga peak stands here"],
          ["ABU ~1,200 m", "Sirohi", "Batholith"],
          ["BHOMAT", "Udaipur-Dungarpur", "Bhil land"],
          ["LASADIYA", "East of Jaisamand lake (Salumbar-Pratapgarh)", "Cut-up badland plateau"],
          ["KANKWARI, KRANSKA", "Alwar", "Sariska tiger reserve"],
          ["MESA", "Chittorgarh", "The fort hill"],
          ["UPARMAL", "Bijolia (Bhilwara) to Bhainsrorgarh (Chittorgarh)", "Lava upland, counted with Hadoti"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Which is 2nd highest: Bhorat or Abu?",
        text: "By height it is Uriya 1,360 > Bhorat 1,225 > Abu ~1,200, so BHORAT is second. Some class lists call Abu second; go by the heights.",
      },
      { type: "diagram", diagram: "magma-forms", caption: "Magma that cools under the ground. Tap each form." },
      {
        type: "points",
        items: [
          "ABU BLOCK = a BATHOLITH: a big granite dome later laid bare by erosion.",
          "MEWAL = the hilly region between Banswara and Dungarpur. Do not mix it with Mewar or Mewat.",
        ],
      },
    ],
  },
  {
    id: "nals",
    title: "Nal: the passes",
    blocks: [
      {
        type: "text",
        text: "A NAL (naal) is a narrow, low path between hills that joins the two sides of a mountain - a pass. Most are in the southern Aravalli, above all in RAJSAMAND. They were the old trade and army routes between Mewar, Marwar and Merwara.",
      },
      { type: "diagram", diagram: "aravalli-map", caption: "Passes layer.", props: { layer: "nals" } },
      {
        type: "table",
        head: ["Nal", "Where", "Connects / remember"],
        rows: [
          ["PAGALYA", "Rajsamand", "MEWAR ↔ MARWAR (Pali)"],
          ["BARR", "Beawar", "MARWAR ↔ MERWARA (Ajmer)"],
          ["DESURI", "Pali", "Pali ↔ Charbhuja temple (Rajsamand)"],
          ["HATHIGUDA", "Rajsamand", "Rajsamand - Gogunda - Sirohi side"],
          ["PHULWARI", "Kotra hills, Udaipur", "Sei, Mansi, Wakal rivers flow through"],
          ["DHEBAR", "Salumbar (old Udaipur)", "JAISAMAND lake (Gomti river)"],
        ],
      },
      {
        type: "points",
        items: [
          "By district - RAJSAMAND: Somesar, Hathiguda, Khamli ghat, Goram ghat, Pagalya.",
          "BEAWAR: Barr, Parvariya, Sura (Shivpura) ghat. PALI: Desuri.",
          "UDAIPUR side: Kevda, Phulwari, Hathi nal; Dhebar is now in Salumbar.",
        ],
      },
      {
        type: "mnemonic",
        title: "Pagalya vs Barr",
        text: "Mewar-Marwar = PAGALYA. Marwar-Merwara = BARR.",
        expand: ["Mewar = Udaipur-Rajsamand side. Marwar = Jodhpur-Pali side. Merwara = Ajmer-Beawar."],
      },
    ],
  },
  {
    id: "hills-rivers",
    title: "Hills, river sources and special shapes",
    blocks: [
      { type: "diagram", diagram: "aravalli-map", caption: "River sources layer: which hill gives which river?", props: { layer: "rivers" } },
      {
        type: "table",
        title: "River sources (asked every year)",
        head: ["Hills", "District", "River"],
        rows: [
          ["Khamnor", "Rajsamand", "BANAS"],
          ["Bijral", "Rajsamand", "KHARI"],
          ["Diver", "Rajsamand", "KOTHARI"],
          ["Gogunda", "Udaipur", "AYAD (later BERACH)"],
          ["Beechhamera", "Udaipur", "SOM"],
          ["Nag hills", "Ajmer", "LUNI"],
          ["Bairath", "Kotputli-Behror", "BANGANGA"],
          ["Sewar", "Jaipur", "SABI"],
          ["Manoharpur", "Jaipur", "MENTHA (Mendha)"],
          ["Khandela", "Sikar", "KANTLI"],
          ["Udaynath", "Alwar", "RUPAREL"],
        ],
      },
      {
        type: "table",
        title: "Hills by district",
        head: ["Hill", "District", "Remember"],
        rows: [
          ["Trikoot hill", "Jaisalmer", "Sonar fort"],
          ["Trikoot mountain", "Karauli", "Kaila Devi temple"],
          ["Chidiya Took", "Jodhpur", "Mehrangarh fort"],
          ["Chhappan hills", "Balotra (Siwana)", "56 hills, circular; Nakoda = 'Mewa Nagar', Piplud = 'mini Mount Abu'"],
          ["Sundha mountain", "Jalore", "Sundha Mata, bear reserve, 1st ROPEWAY (2006)"],
          ["Dora 869 m", "Jalore", "Highest of the Jaswantpura hills"],
          ["Roja, Israna, Jharola", "Jalore", "Granite + rhyolite"],
          ["Bhakar", "Sirohi", "Small, steep hills of the southern Aravalli"],
          ["Machhla Magra", "Udaipur", "2nd ropeway (2008), by Pichhola"],
          ["Moti Magri", "Udaipur", "By Fateh Sagar"],
          ["Jarga + Raga", "Udaipur", "Green land between them = DESH HARO"],
          ["Eagle hill (Cheel ka Teela)", "Jaipur", "Jaigarh fort"],
          ["Jhalana Doongri", "Jaipur", "Leopard reserve"],
          ["Beejak, Bheem, Ganesh doongri", "Kotputli-Behror", "Bairath (Viratnagar) civilisation"],
          ["Khandela", "Sikar", "Uranium (Khandela-Rohil)"],
          ["Harsh", "Sikar", "Harshnath temple"],
          ["Bijasan", "Bhilwara", "-"],
          ["Arawala", "Bundi", "Bijasan Mata temple (Indragarh)"],
        ],
      },
      {
        type: "table",
        title: "Hills with a special shape",
        head: ["Shape", "Hills", "District"],
        rows: [
          ["CIRCULAR", "Chhappan hills", "Balotra"],
          ["HORSE-SHOE", "Ramgarh hills", "Baran"],
          ["SAUCER", "Girwa hills", "Udaipur"],
          ["CRESCENT", "Bundi and Mukundra", "Bundi, Kota-Jhalawar"],
          ["SNAKE", "Nag hills", "Ajmer"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Two Trikoots, two Chhappans",
        text: "TRIKOOT: hill in Jaisalmer (Sonar fort), mountain in Karauli (Kaila Devi). CHHAPPAN: hills in Balotra (56 circular hills), PLAIN in Banswara-Pratapgarh (56 villages, Mahi).",
      },
    ],
  },
  {
    id: "rocks-importance",
    title: "Rocks and importance of the Aravalli",
    blocks: [
      {
        type: "points",
        items: [
          "A.M. HERON studied the geology of the Aravalli.",
          "Three rock groups to name: AJABGARH, ALWAR and RAIALO. Alwar + Ajabgarh = the Delhi supergroup, lying over older Aravalli rocks; Raialo = the marble series.",
        ],
      },
      {
        type: "table",
        title: "Importance - 6 points (Mains, 2 marks)",
        head: ["Point", "Line to write"],
        rows: [
          ["Stops the desert", "A wall against the eastward march of the Thar"],
          ["Biodiversity", "Most of Rajasthan's forests and wildlife"],
          ["Minerals", "Metallic minerals: zinc, lead, copper"],
          ["Rivers", "Most rivers of Rajasthan rise here"],
          ["Lakes", "Jaisamand, Rajsamand, Pushkar, Anasagar"],
          ["Tribes", "Home of the Meena, Bhil and Garasia"],
        ],
      },
    ],
  },
  {
    id: "eastern-plain",
    title: "Eastern plain: 23% of land, 39% of people",
    blocks: [
      { type: "diagram", diagram: "plains-map", caption: "Tap a plain for its soil and crops. Switch to population density." },
      {
        type: "text",
        text: "Made of river sediment (ALLUVIUM) laid down in the PLEISTOCENE. Three parts: the MAHI plain, the BANAS + BANGANGA plain, and the CHAMBAL plain.",
      },
      {
        type: "table",
        head: ["Part", "Other name", "Districts", "Soil", "Crops"],
        rows: [
          ["MAHI", "Vagad; CHHAPPAN plain (56 villages)", "Dungarpur, Banswara, Pratapgarh", "Red loamy", "Maize, rice, sugarcane"],
          ["BANAS south", "MEWAR plain", "Rajsamand, Bhilwara, Chittorgarh, Udaipur", "Brown", "Maize, jowar, mustard"],
          ["BANAS north", "MALPURA-KARAULI plain", "Ajmer, Tonk, Sawai Madhopur", "Brown", "Maize, jowar, mustard"],
          ["BANGANGA", "Rohi plain", "Jaipur, Kotputli-Behror, Dausa", "Alluvial (most fertile)", "Wheat, barley, mustard"],
          ["CHAMBAL", "BEEHAD (ravine) plain", "Kota, Bundi, S. Madhopur, Karauli, Dholpur, Chittorgarh", "Black + alluvial", "Mustard, wheat, rice"],
        ],
      },
      {
        type: "mnemonic",
        title: "Densest districts: J-B-D-A",
        text: "Jaipur 595 > Bharatpur 503 > Dausa 476 > Alwar 438 people per km² (Census 2011). Rajasthan average: 200.",
        expand: ["All four lie on the Banganga side, on the most fertile alluvium."],
      },
      { type: "diagram", diagram: "gully", caption: "How a ravine (beehad) is born, step by step." },
      {
        type: "points",
        items: [
          "BEEHAD = badland made by GULLY EROSION. Biggest along the CHAMBAL: Dholpur, Karauli, Sawai Madhopur, Kota. Fix: bunds, trees, gully plugs.",
          "MAHI KANCHAN = maize variety; MAHI SUGANDHA = rice variety. Both from the Banswara research station.",
          "Importance: high farm output, high population density, best infrastructure, industry (Jaipur, Bhiwadi, Neemrana), and birds.",
          "KEOLADEO (Bharatpur) = 'paradise of birds'; BANDH BARETHA (Bharatpur) = 'home of birds'.",
        ],
      },
    ],
  },
  {
    id: "hadoti",
    title: "Hadoti plateau and the Great Boundary Fault",
    blocks: [
      { type: "diagram", diagram: "hadoti-map", caption: "Map view and a side view of the fault." },
      {
        type: "points",
        items: [
          "6.89% of the area, 11% of the people. Made of BASALT LAVA of the CRETACEOUS age (Deccan trap) + older VINDHYAN sedimentary rocks.",
          "GREAT BOUNDARY FAULT (GBF): between the ARAVALLI and the VINDHYAN rocks, on the NORTH + WEST edge of Hadoti. Runs through Bundi, Bhilwara, Chittorgarh and the Dang (Sawai Madhopur, Karauli, Dholpur).",
        ],
      },
      {
        type: "table",
        title: "2 main divisions",
        head: ["Division", "Where", "Rocks"],
        rows: [
          ["DECCAN LAVA PLATEAU", "South: Pratapgarh, Jhalawar + UPARMAL; part of the Malwa plateau", "Basalt"],
          [
            "VINDHYAN SCARPLAND",
            "Dang belt (Karauli, Dholpur, S. Madhopur) + Kota, Bundi, Baran, Jhalawar",
            "Sandstone (Dholpur stone), red stone, Kota stone, limestone, diamond",
          ],
        ],
      },
      {
        type: "table",
        title: "3 sub-divisions",
        head: ["Sub-division", "Where", "Remember"],
        rows: [
          ["CRESCENT HILLS", "BUNDI hills 96 km; MUKUNDRA hills 120 km (Kota-Jhalawar)", "Half-moon ridges"],
          ["SHAHABAD UPLAND", "Baran (east)", "Horse-shoe hills; RAMGARH crater lake"],
          ["DAG-GANGDHAR UPLAND", "Jhalawar (south-west)", "Part of the Malwa lava upland"],
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "Ramgarh crater (Baran)",
        text: "A ring of hills made by an ancient METEOR impact, with a lake in the bowl. India's 3rd confirmed impact crater, after LONAR (Maharashtra) and DHALA (MP).",
      },
    ],
  },
  {
    id: "mains",
    title: "Mains: model answers",
    blocks: [
      {
        type: "callout",
        tone: "key",
        title: "Importance of the Aravalli (50 words)",
        text: "The Aravalli, India's oldest fold mountain, is a wall against the march of the Thar. It holds most of Rajasthan's forests and wildlife, its metallic minerals (zinc, lead, copper), the sources of rivers like the Banas and Luni, lakes such as Jaisamand and Pushkar, and is home to the Bhil, Meena and Garasia.",
      },
      {
        type: "points",
        items: [
          "Q: Describe the physical divisions of Rajasthan. Plan for 200 words:",
          "Intro, 1 line: by relief + climate Rajasthan has 4 divisions.",
          "Desert: Tethys origin, 640 × 300 km, 61.11%; arid (with / without dunes) + the 4 semi-arid parts.",
          "Aravalli: 3 parts with highest peaks, plateaus (Uriya, Bhorat, Abu), nals (Pagalya, Barr, Desuri).",
          "Eastern plain: 3 parts + soils; densest and most fertile.",
          "Hadoti: 2 main divisions, 3 sub-divisions, the GBF. End with a small map if allowed.",
        ],
      },
    ],
  },
];

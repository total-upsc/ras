import type { Section } from "@/domain/types";

// Chapter 3 - Physical divisions of Rajasthan and the North-West Desert (Thar). F6 Lec 7-13, from his notes.

export const sections: Section[] = [
  {
    id: "big-picture",
    title: "The whole chapter in two lines",
    blocks: [
      {
        type: "callout",
        tone: "key",
        title: "If you remember nothing else",
        text: "By relief + climate Rajasthan has 4 physical divisions: DESERT 61.11% of the area (40% of the people), ARAVALLI 9% (10%), EASTERN PLAIN 23% (39%), HADOTI PLATEAU 6.89% (11%). The Thar sits on the old Tethys sea-bed (Tertiary), became a desert in the Pleistocene, and splits into ARID (under 25 cm rain) and SEMI-ARID (25-50 cm) parts full of dunes, salt Ranns and khadins.",
      },
      {
        type: "table",
        title: "Number card - learn these first",
        head: ["Fact", "Value", "Fact", "Value"],
        rows: [
          ["Desert: area / people", "61.11% / ~40%", "Aravalli: area / people", "9% / ~10%"],
          ["Eastern plain: area / people", "23% / ~39%", "Hadoti: area / people", "6.89% / ~11%"],
          ["V.C. Mishra divisions", "7 (book, 1967)", "Thar length × width", "640 km × 300 km"],
          ["Average height of Thar", "200-300 m", "Slope of the desert", "North-east → south-west"],
          ["Arid desert", "0-25 cm, ~1 lakh km²", "Semi-arid desert", "25-50 cm, ~75,000 km²"],
          ["Arid area under dunes", "58.5%", "Barkhan height", "10-20 m"],
          ["Lathi series", "~60 km, Pokaran-Mohangarh", "Akal wood fossils", "Jurassic, ~18 crore yrs"],
          ["Bap boulder clay", "Permo-Carboniferous", "Thar: India / Pakistan", "85% / 15%"],
        ],
      },
      { type: "diagram", diagram: "geo-order", caption: "Land and people do not have the same order.", props: { set: "area" } },
    ],
  },
  {
    id: "divide",
    title: "Two ways to divide Rajasthan",
    blocks: [
      {
        type: "points",
        items: [
          "(a) By a SCHOLAR's own scheme - Prof. V.C. Mishra, book 'Geography of Rajasthan' (1967): 7 regions.",
          "(b) By GEOGRAPHIC factors - relief + climate: 4 physical divisions. This is the one RPSC uses most.",
        ],
      },
      { type: "diagram", diagram: "divisions-map", caption: "Switch to 'Mishra 7' to see his regions.", props: { mode: "mishra" } },
      {
        type: "table",
        title: "V.C. Mishra's 7 regions = 3 + 1 + 3",
        head: ["Side", "Region"],
        rows: [
          ["West of Aravalli", "1 Canal (Nahri) region - Ganganagar, Hanumangarh"],
          ["West of Aravalli", "2 Arid desert"],
          ["West of Aravalli", "3 Semi-arid desert"],
          ["Centre", "4 Aravalli region"],
          ["East of Aravalli", "5 Eastern agricultural-industrial region"],
          ["East of Aravalli", "6 South-eastern agricultural region (Hadoti)"],
          ["East of Aravalli", "7 Chambal ravine (beehad) region"],
        ],
      },
      {
        type: "mnemonic",
        title: "3 + 1 + 3 = 7",
        text: "Three desert-side regions (canal, arid, semi-arid), the Aravalli in the middle, three east-side regions (agri-industrial, Hadoti, Chambal ravines).",
        expand: [
          "West: water decides - canal-watered, dry, half-dry.",
          "East: work decides - farms + industry, the black-soil plateau, and the ravines (badlands) of the Chambal.",
        ],
      },
    ],
  },
  {
    id: "four-divisions",
    title: "The 4 physical divisions",
    blocks: [
      { type: "diagram", diagram: "divisions-map", caption: "Tap a division. Switch between area and population." },
      {
        type: "table",
        head: ["", "1 Desert", "2 Aravalli", "3 Eastern plain", "4 Hadoti plateau"],
        rows: [
          ["Area", "61.11%", "9%", "23%", "6.89%"],
          ["Population", "~40%", "~10%", "~39%", "~11%"],
          ["Climate", "Arid + semi-arid", "Sub-humid", "Humid", "Very humid (wettest)"],
          ["Rain (approx)", "under 25 to 50 cm", "50-90 cm (Abu ~150)", "60-80 cm", "80-100 cm +"],
          ["Districts (class count)", "13 west of Aravalli", "13 touch it; mainly 7", "10", "7"],
          ["Main soil", "Sandy", "Mountain / forest", "Alluvial", "Black (cotton)"],
          ["Origin (Ch 1)", "Tethys sea-bed (T)", "Gondwana (G)", "River alluvium (T)", "Gondwana lava (G)"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Area order vs population order",
        text: "AREA: desert > plain > Aravalli > Hadoti (61.11 > 23 > 9 > 6.89). PEOPLE: desert > plain > Hadoti > Aravalli (40 > 39 > 11 > 10). Hadoti and Aravalli swap places. And 39 + 11 = 50: the eastern third of the land holds half the people.",
      },
      { type: "diagram", diagram: "relief-profile", caption: "Walk across Rajasthan from west to east." },
      {
        type: "points",
        items: [
          "13 districts lie WEST of the Aravalli; SIROHI is the only one of them that is NOT desert (it is Aravalli hill country).",
          "Rain order to learn: desert < Aravalli < plain < Hadoti. Hadoti = wettest division.",
          "Core Hadoti = the 4 Kota-division districts (Kota, Bundi, Baran, Jhalawar); the class count of 7 adds the plateau parts of Chittorgarh, Pratapgarh, Bhilwara.",
          "Salinity in the west = the old Tethys sea: brine stays trapped in rocks. NaCl is about 78% of the salts in sea water.",
          "Particle sizes: clay < silt < sand < gravel < boulder. Wind can lift only up to sand → dunes are SAND; boulders need ice or floods.",
        ],
      },
      { type: "diagram", diagram: "desert-sort", caption: "Which division does the clue describe?", props: { set: "division" } },
    ],
  },
  {
    id: "thar-basics",
    title: "The Thar: age, size and slope",
    blocks: [
      {
        type: "callout",
        tone: "key",
        title: "Age of the Thar",
        text: "Built on the floor of the old TETHYS SEA; those sediments are TERTIARY (6.6 crore - 26 lakh years ago). It became a DESERT in the PLEISTOCENE (Quaternary, 26 lakh - 11,700 years ago). Exam line: 'Tertiary + Pleistocene'.",
      },
      {
        type: "points",
        items: [
          "Size: LENGTH 640 km, WIDTH 300 km, average HEIGHT 200-300 m above sea level.",
          "SLOPE: high in the north-east, low in the south-west → desert rivers run NE → SW (RAS Pre favourite).",
          "LUNI = longest river of the Indian desert and of west Rajasthan. Starts near Ajmer (Nag hills), ends in the RANN OF KUTCH.",
          "The ARAVALLI is the water divide: west-side rivers go to the Arabian Sea / Rann; east-side rivers go to the Bay of Bengal (via Yamuna-Ganga).",
          "Thar in all: about 2 lakh km² (some books 2,38,254 km²); 85% in India, 15% in Pakistan. Rajasthan holds ~62% of India's Thar.",
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Two different 61-62% figures",
        text: "Desert = 61.11% of RAJASTHAN's area. Rajasthan = ~62% of INDIA's Thar. Read which whole the question means.",
      },
      { type: "diagram", diagram: "geo-order", caption: "Which came first?", props: { set: "rocks" } },
    ],
  },
  {
    id: "arid-semiarid",
    title: "Arid vs semi-arid desert; Erg, Hamada, Reg",
    blocks: [
      { type: "diagram", diagram: "divisions-map", caption: "Desert mode: the arid west and the 4 semi-arid parts.", props: { mode: "desert" } },
      {
        type: "table",
        head: ["", "ARID desert", "SEMI-ARID desert"],
        rows: [
          ["Rain", "0-25 cm", "25-50 cm"],
          ["Area", "~1 lakh km²", "~75,000 km²"],
          ["Name", "Marusthali (the real sand desert)", "Rajasthan BANGAR (Bagar)"],
          ["Where", "Jaisalmer, Barmer, Bikaner, west Jodhpur", "Between the 25 cm line and the Aravalli"],
          ["Split", "WITH dunes (58.5%) + WITHOUT dunes (rocky)", "4 parts: Luni, Nagauri, Shekhawati, Ghaggar"],
        ],
      },
      {
        type: "table",
        title: "3 kinds of desert surface",
        head: ["Word", "Meaning", "In Rajasthan"],
        rows: [
          ["ERG", "Sand sea - only sand", "Dune country: Jaisalmer, Barmer, Bikaner"],
          ["HAMADA", "Bare rock plateau", "Jaisalmer (Ramgarh, Pokaran, Lodurva), parts of Barmer, Phalodi"],
          ["REG", "Gravel + pebble plain", "Patches between the two"],
        ],
      },
      {
        type: "points",
        items: [
          "Why no dunes on the hamada? Hard rock - wind sweeps the sand away instead of piling it.",
          "MOST dunes = JAISALMER. ALL types of dunes = JODHPUR (old district).",
          "'Rathi' is the cow breed of the dry north-west (Bikaner-Ganganagar) - not the name of the desert.",
        ],
      },
      { type: "diagram", diagram: "desert-sort", caption: "Real desert or half-dry belt?", props: { set: "dry" } },
    ],
  },
  {
    id: "dunes",
    title: "The 9 types of sand dunes",
    blocks: [
      { type: "diagram", diagram: "dune-types", caption: "Tap a dune. Quiz mode shows a shape and asks its name." },
      {
        type: "table",
        head: ["Dune", "Shape", "Where"],
        rows: [
          ["1 Barkhan (barchan)", "Crescent, horns DOWN-wind, 10-20 m; MOST MOVING", "Churu (Bhaleri), Bikaner, Ganganagar"],
          ["2 Transverse", "Ridges at right angle to wind; MOST STABLE", "Bikaner, Ganganagar, Churu"],
          ["3 Linear / longitudinal", "Long ridges PARALLEL to strong wind", "Jaisalmer; Luni, Jawai, Ghaggar basins"],
          ["4 Parabolic (hair-pin)", "Horns UP-wind, held by bushes; MOST COMMON", "All desert districts west of Aravalli"],
          ["5 Seif", "Barkhan with one long arm (wind changed)", "Jaisalmer, Barmer, Bikaner"],
          ["6 Star", "3+ arms; wind from many sides", "Jaisalmer (Mohangarh, Pokaran), Suratgarh"],
          ["7 Shrub coppice = NEBKHA", "Small mounds round bushes", "Jaisalmer, Bikaner, Barmer"],
          ["8 Network", "Ridges joined in a mesh", "Class: Jaisalmer-Bikaner-Barmer; many books: north-east (Hanumangarh)"],
          ["9 Barrier", "Sand piled against hills", "Ajmer - Pushkar, Budha Pushkar"],
        ],
      },
      {
        type: "table",
        title: "Relation to the wind",
        head: ["At RIGHT ANGLE to the wind", "PARALLEL to the wind"],
        rows: [
          ["Transverse", "Linear / longitudinal"],
          ["Barkhan", "Seif"],
          ["Parabolic", "-"],
        ],
      },
      {
        type: "mnemonic",
        title: "Common - Stable - Moving = P - T - B",
        text: "Most COMMON = Parabolic, most STABLE = Transverse, most MOVING = Barkhan. 'PTB'.",
        expand: [
          "Barkhan horns point DOWN-wind; parabolic horns point UP-wind (bushes hold the arms back).",
          "Barkhans form where sand is LESS and wind blows from ONE side; gaps of 100-200 m between them.",
          "Barrier = Pushkar. Star = 3+ winds. Seif = changing wind. Nebkha = shrub coppice.",
        ],
      },
      {
        type: "callout",
        tone: "fix",
        title: "Suratgarh is in Sri Ganganagar",
        text: "Your page 9 says 'Bikaner (Suratgarh)'. Suratgarh is in SRI GANGANAGAR district.",
      },
      { type: "diagram", diagram: "dune-lab", caption: "Choose the wind and the ground. Build all seven." },
      { type: "diagram", diagram: "desert-sort", caption: "How does each dune lie to the wind?", props: { set: "wind" } },
    ],
  },
  {
    id: "semi-arid-parts",
    title: "Semi-arid (Bangar) belt: 4 parts",
    blocks: [
      {
        type: "mnemonic",
        title: "South → North: L-N-S-G",
        text: "'Luni Nagaur Se Ghaggar' - Luni basin, Nagauri upland, Shekhawati inland drainage, Ghaggar plain.",
        expand: ["The belt lies between the 25 cm line (arid west) and the 50 cm line (Aravalli)."],
      },
      {
        type: "table",
        head: ["Part", "Districts", "Key words"],
        rows: [
          [
            "1 Luni basin (GODWAR)",
            "Jodhpur, Balotra, Pali, Barmer, Jalore",
            "Godwari dialect; salty after BALOTRA → halophytes; NEHAD = marshy Luni land in Jalore (Sanchore)",
          ],
          [
            "2 Nagauri upland",
            "Didwana-Kuchaman, Nagaur, part of Ajmer",
            "Salt lakes (Didwana, Kuchaman; Sambhar on the edge); HUMP BELT (Kubad patti) = fluoride → fluorosis",
          ],
          [
            "3 Shekhawati inland drainage",
            "Sikar, Churu, Jhunjhunu",
            "Rivers die in sand (KANTLI); TORAWATI = Kantli catchment; BEED = grassland; JOHAD = raw wells; SAR = rain ponds",
          ],
          [
            "4 Ghaggar plain",
            "Sri Ganganagar, Hanumangarh",
            "Ghaggar basin = NALI / PAAT (also a sheep breed); KATHI / BAGGI = fertile loamy soil → wheat, rice, sugarcane, cotton",
          ],
        ],
      },
      {
        type: "points",
        items: [
          "LUNI = 'lavani' = salty river: after Balotra it flows over salty rocks.",
          "'Kharai camels' (swimming camels) live in KUTCH, Gujarat - not a Rajasthan breed.",
          "Basin = the catchment (covering) area of a river.",
        ],
      },
      { type: "callout", tone: "fix", title: "Spelling", text: "Fluoride / fluorosis (not 'flouraside / florosis')." },
      { type: "diagram", diagram: "desert-sort", caption: "Which part of the belt does the clue belong to?", props: { set: "belt" } },
    ],
  },
  {
    id: "desert-words",
    title: "Desert words: Dhora, Talli, Khadin, Rann, Bolson, Oasis",
    blocks: [
      { type: "diagram", diagram: "desert-section", caption: "Tap each part of the cross-section." },
      {
        type: "table",
        head: ["Word", "Meaning", "Where / example"],
        rows: [
          ["DHORA (Dhori)", "Sand dune", "All over the Thar"],
          ["TALLI / PLAYA", "Low bottom between dunes; short-lived salty rain lake", "Mostly Jaisalmer"],
          ["THALI", "Sandy upland with no river", "Bikaner-Churu"],
          ["KHADIN", "Earthen bund holding run-off; crops grow on the wet bed", "Paliwal Brahmins (15th c.), north Jaisalmer"],
          ["RANN / TAT", "Salty, marshy, infertile low land - salt rises by CAPILLARY action", "Bap, Pokaran, Thob, Rodana, Tal Chhapar"],
          ["BOLSON", "Water basin closed in by hills in a desert", "Sambhar"],
          ["OASIS", "Water + plants in the desert", "Gadisar (Jaisalmer), Kolayat, Gajner (Bikaner)"],
          ["DHORE / DHARIYAN", "Wave-like dunes / shifting dunes", "Mostly Jaisalmer"],
        ],
      },
      {
        type: "table",
        title: "Major Ranns",
        head: ["Rann", "District"],
        rows: [
          ["Bap (also the Bap boulder clay)", "Phalodi"],
          ["Pokaran (nuclear tests 1974, 1998)", "Jaisalmer"],
          ["Bhakri", "Jaisalmer side (class)"],
          ["Thob", "Balotra"],
          ["Rodana", "Barmer"],
          ["Tal Chhapar, Parihara", "Churu"],
        ],
      },
      { type: "callout", tone: "fix", title: "Bolson, not Balsan", text: "The word for a hill-closed desert basin is BOLSON (example Sambhar)." },
      { type: "diagram", diagram: "geo-pairs", caption: "Match each desert word with its meaning.", props: { set: "words" } },
    ],
  },
  {
    id: "special-places",
    title: "Lathi series, fossils, boulder clay, march of the desert",
    blocks: [
      { type: "diagram", diagram: "desert-places", caption: "Explore the places, then try the quiz." },
      {
        type: "points",
        items: [
          "LATHI SERIES = underground water belt POKARAN → MOHANGARH (Jaisalmer), ~60 km; thought to be left-over water of the old SARASWATI.",
          "SEWAN grass grows there → shelter of the GODAWAN (Great Indian Bustard, state bird).",
          "CHANDAN has the most tube wells → 'water pot (ghada) of the Thar'. CAZRI (Jodhpur) studies this zone.",
          "2nd water belt: BAYATU → SANCHORE (Jalore), very deep.",
          "AKAL wood fossils (near Jaisalmer): JURASSIC, ~18 crore years → the Thar once had thick forests.",
          "BAP boulder clay (Phalodi): big stones + fine clay dropped by a GLACIER in the PERMO-CARBONIFEROUS (25-30 crore yrs), when India was in Gondwana near the SOUTH POLE.",
          "PIVNA (Peevna): yellowish poisonous desert snake, mostly Jaisalmer. The 'drinks your breath' story is a myth.",
          "MARCH OF THE DESERT = desertification, SOUTH-WEST → NORTH-EAST towards Haryana; main cause BARKHAN dunes; the ARAVALLI blocks it eastward.",
        ],
      },
      {
        type: "mnemonic",
        title: "Oldest to youngest: B-A-T-T",
        text: "Bap boulder clay (Permo-Carboniferous) → Akal fossils (Jurassic) → Tethys sediments (Tertiary) → Thar desert (Pleistocene).",
        expand: ["25-30 crore → 18 crore → 6.6 crore-26 lakh → 26 lakh-11,700 years ago."],
      },
      {
        type: "callout",
        tone: "fix",
        title: "Two corrections",
        text: "Pangaea was fully joined in the Permian and began breaking up only in the Jurassic, so 'Pangaea split in the Carboniferous' is wrong. 'Ruby mica' is not a Tethys proof - mica comes from old Aravalli rocks (Bhilwara).",
      },
      { type: "diagram", diagram: "geo-pairs", caption: "Match each place with why it is famous.", props: { set: "places" } },
    ],
  },
  {
    id: "importance",
    title: "Importance of the desert (Mains)",
    blocks: [
      {
        type: "table",
        head: ["Area", "Why it matters"],
        rows: [
          ["Renewable energy", "Best sun + wind in India (Jaisalmer, Barmer, Jodhpur, Bikaner)"],
          ["Minerals + fuel", "Petroleum, natural gas (Barmer, Jaisalmer), gypsum, limestone"],
          ["Nuclear test site", "Pokaran: 18 May 1974; 11 + 13 May 1998"],
          ["Salt", "Sambhar, Didwana, Pachpadra brine lakes"],
          ["Tourism", "Camel fest Bikaner, Maru fest Jaisalmer, Thar fest Barmer, Marwar fest Jodhpur"],
          ["Biodiversity", "Most bio-diverse desert in the world (but less than the Aravalli)"],
          ["Animal wealth", "Livestock: Barmer 1st, Jodhpur 2nd (class)"],
          ["Military training", "Field firing ranges: Chandan, Pokaran, Mahajan"],
          ["Farm produce", "Bajra, moong, moth, mustard, sesame"],
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "Model answer (50 words)",
        text: "The Thar (61.11% of Rajasthan) is a resource zone, not a waste land: India's best solar-wind potential, oil and gas of Barmer-Jaisalmer, salt lakes, the Pokaran test range and army firing ranges, the most diverse desert ecosystem, large livestock wealth and a strong desert-tourism economy.",
      },
      { type: "diagram", diagram: "geo-pairs", caption: "Festivals, plants, birds and more.", props: { set: "life" } },
    ],
  },
];

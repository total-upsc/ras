import type { Section } from "@/domain/types";

// Chapter 5 - Climate of Rajasthan (F6 Lec 21-30).

export const sections: Section[] = [
  {
    id: "big-picture",
    title: "The whole chapter in two lines",
    blocks: [
      {
        type: "callout",
        tone: "key",
        title: "If you remember nothing else",
        text: "Rajasthan has a SUB-TROPICAL, mostly ARID to SEMI-ARID, CONTINENTAL climate: very hot summers, cold winters and little, uncertain rain, because it is far from the sea and the Aravalli lies PARALLEL to the Arabian Sea wind. Rain comes mainly from the SOUTH-WEST MONSOON (late June to mid-September) and falls from SOUTH-EAST to NORTH-WEST: Jhalawar ~100 cm, Jaisalmer ~10 cm, state average ~57.5 cm.",
      },
      {
        type: "table",
        title: "Number card - learn these first",
        head: ["Fact", "Value", "Fact", "Value"],
        rows: [
          ["Average yearly rain", "~57.5 cm", "Lapse rate", "6.5 °C fall per 1 km height"],
          ["Most rain: district", "Jhalawar ~100 cm", "Most rain: place", "Mt Abu ~150 cm"],
          ["Least rain: district", "Jaisalmer ~10 cm", "Least rain: place", "Sam ~5 cm"],
          ["Hottest place", "Phalodi 51 °C (19 May 2016)", "Hottest district", "Churu"],
          ["Biggest day-night range", "Jaisalmer district", "Biggest summer-winter range", "Churu district"],
          ["Monsoon enters Rajasthan", "~25 June, Banswara-Dungarpur", "Most dust storms", "Sri Ganganagar ~27 days a year"],
          ["Hottest month", "June", "Wettest month", "July"],
        ],
      },
    ],
  },
  {
    id: "meaning",
    title: "Climate and weather",
    blocks: [
      {
        type: "text",
        text: "The ATMOSPHERE is the blanket of air round the earth. It has three things: GASES (nitrogen 78%, oxygen 21%, argon, carbon dioxide), WATER VAPOUR and DUST. Together they decide the heat, wind and rain of a place.",
      },
      {
        type: "table",
        title: "Weather or climate?",
        head: ["", "Weather", "Climate"],
        rows: [
          ["Time", "Hours or days", "Average of about 30 years"],
          ["Changes", "Every day", "Hardly at all for years"],
          ["Example", "Today Jaipur is cloudy, 18 °C", "Jaipur has hot summers and a short rainy season"],
        ],
      },
      {
        type: "table",
        title: "Rajasthan's climate in 3 words",
        head: ["Word", "Why"],
        rows: [
          ["SUB-TROPICAL", "Lies between 23°3' N and 30°12' N; the Tropic of Cancer crosses Banswara-Dungarpur in the south"],
          ["ARID / SEMI-ARID", "The west and north get less than 50 cm of rain"],
          ["CONTINENTAL (extreme)", "Big gap between day and night and between summer and winter; rain is uncertain"],
        ],
      },
    ],
  },
  {
    id: "factors",
    title: "7 factors that make the climate",
    blocks: [
      { type: "diagram", diagram: "climate-lab", caption: "Five small experiments: sun angle, sea, height, mountains, breeze." },
      {
        type: "table",
        title: "Factor and its effect here",
        head: ["Factor", "Effect on Rajasthan"],
        rows: [
          ["1 LATITUDE", "Close to the Tropic of Cancer: near-vertical sun in June, very hot"],
          ["2 DISTANCE FROM SEA", "Dry air; extreme day-night and summer-winter range"],
          ["3 HEIGHT", "Mt Abu is about 8 °C cooler than the plains"],
          ["4 MOUNTAIN DIRECTION", "Aravalli runs parallel to the Arabian Sea branch and cannot stop it: the west stays dry"],
          ["5 LAND AND WATER WINDS", "The Thar heats fast, becomes a low-pressure area and pulls the monsoon in"],
          ["6 JET STREAMS", "Winter westerly jet brings western disturbances, that is mawath"],
          ["7 OCEAN CURRENTS", "El Niño weakens our monsoon, La Niña strengthens it"],
        ],
      },
      {
        type: "points",
        title: "The why",
        items: [
          "LATITUDE: near the equator the rays are STRAIGHT and heat a small area; near the poles they are SLANT and spread over a big area. So temperature falls as latitude rises.",
          "SEA: water heats and cools SLOWLY, so the coast is mild. Most of Rajasthan lies hundreds of km inland, so it has a continental climate.",
          "HEIGHT: temperature falls 6.5 °C for every 1 km (1 °C per ~165 m). This is the NORMAL LAPSE RATE. Height is measured from MEAN SEA LEVEL, the average of high tide and low tide.",
          "MOUNTAINS: the Western Ghats stand ACROSS the wind, so air rises and it pours. The Aravalli is PARALLEL, so the wind slides past.",
          "BREEZE: by DAY land is hotter = low pressure = SEA BREEZE blows in. By NIGHT it reverses = LAND BREEZE.",
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Temperature and height",
        text: "'Temperature is inversely related to height' only means it falls as you go up. It is not an exact 1/height formula: the real rule is 6.5 °C per km.",
      },
    ],
  },
  {
    id: "jets-currents",
    title: "Jet streams and ocean currents",
    blocks: [
      {
        type: "text",
        text: "A JET STREAM is a narrow belt of very fast wind (150-300 km/h), 8-15 km above the ground. It is made by the temperature difference between regions and the earth's rotation.",
      },
      {
        type: "table",
        title: "Which jet, when, what",
        head: ["Jet", "Season", "Work"],
        rows: [
          ["Subtropical WESTERLY jet", "Winter: shifts south of the Himalaya", "Carries western disturbances: winter rain and cold waves"],
          ["Tropical EASTERLY jet", "Summer: forms over India", "Helps the monsoon burst in suddenly"],
        ],
      },
      { type: "diagram", diagram: "el-nino", caption: "Switch between a normal year, El Niño and La Niña." },
      {
        type: "table",
        title: "El Niño and La Niña",
        head: ["", "El Niño", "La Niña"],
        rows: [
          ["Water off Peru", "Warm", "Cold"],
          ["Name means", "Child Christ (little boy); appears around Christmas", "Little girl, the 'younger sister'"],
          ["Our monsoon", "Late and weak: less rain, drought", "On time and strong: more rain"],
        ],
      },
      {
        type: "points",
        items: [
          "WARM current = more evaporation = more rain on the coast.",
          "COLD current = less evaporation = dry coast. Deserts such as the Atacama lie beside cold currents.",
        ],
      },
    ],
  },
  {
    id: "general",
    title: "General classification: 5 rain zones",
    blocks: [
      { type: "diagram", diagram: "climate-zones", caption: "General view. Tap a zone, then play 'name the zone'.", props: { system: "general" } },
      {
        type: "table",
        title: "5 types by rainfall",
        head: ["Type", "Rain", "Area", "Vegetation"],
        rows: [
          ["ARID", "0-20 cm", "Far west: Jaisalmer, west Barmer, west Bikaner, Phalodi", "Xerophytes: khejri, rohida, ker, sewan grass"],
          ["SEMI-ARID", "20-40 cm", "Ganganagar, Hanumangarh, Churu, Shekhawati, Nagaur, Jodhpur, Jalore, Pali", "Thorny scrub and steppe grass"],
          ["SUB-HUMID", "40-60 cm", "Aravalli belt: Jaipur, Ajmer, Tonk, Dausa, Alwar", "Dry deciduous with scrub"],
          ["HUMID", "60-80 cm", "Eastern plain: Bharatpur, Dholpur, Karauli, Sawai Madhopur, Bundi, Bhilwara, Udaipur side", "Dry deciduous: dhok, salar"],
          ["VERY HUMID", "80-120 cm", "Hadoti, Vagad and Mt Abu", "Moist deciduous: teak, bamboo"],
        ],
      },
      {
        type: "mnemonic",
        title: "20, 40, 60, 80, 120",
        text: "The zones climb in steps of 20 cm from the north-west to the south-east; only the last one is wider (80-120).",
        expand: ["Arid + semi-arid together = the north-west desert.", "Basis of this classification = RAINFALL."],
      },
    ],
  },
  {
    id: "koppen",
    title: "Köppen: the vegetation man",
    blocks: [
      {
        type: "text",
        text: "Wladimir KÖPPEN (1918) said plants show the climate best. So he drew his lines at the monthly temperature and rainfall where the VEGETATION changes. Each letter in his code tells one thing.",
      },
      { type: "diagram", diagram: "code-decoder", caption: "Tap each letter to decode it, then switch to 'Guess the code'.", props: { system: "koppen" } },
      {
        type: "table",
        title: "The 4 types in Rajasthan",
        head: ["Code", "Climate", "Vegetation", "Where"],
        rows: [
          ["Aw", "Tropical humid, dry winter", "Savanna: tall grass, teak, bamboo", "Vagad + Hadoti"],
          ["BWhw", "Hot dry desert", "Xerophytes: khejri, ker, rohida", "Jaisalmer, Bikaner, Sri Ganganagar, west Barmer, Phalodi"],
          ["BShw", "Semi-arid steppe", "Short grass: sewan, dhaman", "Luni basin, Nagaur, Shekhawati, Churu, Hanumangarh"],
          ["Cwg", "Sub-tropical, mild and dry winter", "Dry deciduous: dhok, salar", "East of the Aravalli, from Alwar to Udaipur"],
        ],
      },
      { type: "diagram", diagram: "climate-zones", caption: "Köppen view.", props: { system: "koppen" } },
      {
        type: "table",
        title: "The big letters",
        head: ["Letter", "Meaning", "Rule"],
        rows: [
          ["A", "Tropical", "Coldest month 18 °C or more"],
          ["B", "Dry", "Evaporation is more than rainfall"],
          ["C", "Warm temperate", "Coldest month between 18 °C and -3 °C"],
          ["D", "Snow", "Coldest below -3 °C, warmest above 10 °C"],
          ["E", "Polar", "Warmest month below 10 °C"],
        ],
      },
      {
        type: "mnemonic",
        title: "Largest area vs most districts",
        text: "LARGEST area = BShw. MOST districts = Cwg.",
        expand: [
          "Cwg districts: ABCD (Alwar, Bharatpur, Karauli, Dholpur) + ABBD (Ajmer, Bhilwara, Bundi, Dausa) + RSU (Rajsamand, Sirohi, Udaipur) + Jaipur, Tonk, Sawai Madhopur, Chittorgarh.",
          "BWhw = 'JaBi-Ga' (Jaisalmer, Bikaner, Ganganagar) + west Barmer, west Jodhpur.",
          "D and E are NOT found in Rajasthan: no snow, no polar cold.",
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "What is the g in Cwg?",
        text: "g = GANGES TYPE: the hottest month (May-June) comes BEFORE the monsoon. It does not mean grassland.",
      },
    ],
  },
  {
    id: "trewartha",
    title: "Trewartha: Köppen made simpler",
    blocks: [
      {
        type: "text",
        text: "TREWARTHA changed Köppen's system (1966) and gave more weight to RAINFALL. His codes for Rajasthan look like Köppen's, only shorter. Many books call his system more realistic for India.",
      },
      {
        type: "table",
        title: "Köppen and Trewartha side by side",
        head: ["Area", "Köppen", "Trewartha", "Rain"],
        rows: [
          ["Vagad + Hadoti", "Aw", "Aw", "80-120 cm"],
          ["Far west", "BWhw", "BWh", "0-20 cm"],
          ["West of the Aravalli", "BShw", "BSh", "20-40 cm"],
          ["East of the Aravalli", "Cwg", "Caw", "40-80 cm"],
        ],
      },
      { type: "diagram", diagram: "climate-zones", caption: "Trewartha view: the same four areas, shorter codes.", props: { system: "trewartha" } },
      {
        type: "callout",
        tone: "trap",
        title: "Caw, not Ca'w",
        text: "a = HOT SUMMER, the warmest month is above 22 °C. The prime sign (') belongs to Thornthwaite only.",
      },
    ],
  },
  {
    id: "thornthwaite",
    title: "Thornthwaite: how much rain is useful?",
    blocks: [
      {
        type: "text",
        text: "THORNTHWAITE (1933) asked: after the heat EVAPORATES the water, how much is left for plants? So his code has three parts: humidity, heat, dry season.",
      },
      { type: "diagram", diagram: "code-decoder", caption: "Decode Thornthwaite's letters.", props: { system: "thornthwaite" } },
      {
        type: "table",
        title: "The 4 types in Rajasthan",
        head: ["Code", "Climate", "Where"],
        rows: [
          ["CA'w", "Sub-humid, hot, dry winter", "Vagad + Hadoti"],
          ["DA'w", "Semi-arid, hot, dry winter", "Aravalli, eastern plain, Shekhawati, Nagaur, Jalore, Pali"],
          ["DB'w", "Semi-arid, cooler because of cold winters", "North: Bikaner, Churu, Sri Ganganagar, Hanumangarh"],
          ["EA'd", "Arid desert, dry in ALL seasons", "West: Jaisalmer, Barmer, Phalodi"],
        ],
      },
      { type: "diagram", diagram: "climate-zones", caption: "Thornthwaite view.", props: { system: "thornthwaite" } },
      {
        type: "table",
        title: "What each part tells",
        head: ["Part of the code", "Tells", "Letters"],
        rows: [
          ["1st capital", "Humidity", "A very humid, B humid, C sub-humid, D semi-arid, E arid"],
          ["2nd capital with '", "Heat", "A' hot, B' warm, C' cool"],
          ["Small letter", "Dry season", "w winter dry, s summer dry, d dry all year, r wet all year"],
        ],
      },
      {
        type: "mnemonic",
        title: "Never mix the three men",
        text: "Prime sign (') = THORNTHWAITE. A 'g' at the end = KÖPPEN. Same letters but shorter = TREWARTHA.",
        expand: [
          "Largest in Thornthwaite = DA'w. Largest in Köppen = BShw.",
          "Basis: Köppen = VEGETATION, Trewartha = RAINFALL, Thornthwaite = EVAPORATION (useful rain and heat).",
          "Thornthwaite's first letters A and B (very humid, humid) are not found in Rajasthan.",
        ],
      },
    ],
  },
  {
    id: "summer",
    title: "Summer: loo, dust storm, sand cyclone",
    blocks: [
      { type: "diagram", diagram: "season-wheel", caption: "Tap a month: sun, wind, rain and events." },
      {
        type: "table",
        title: "The 4 seasons",
        head: ["Season", "Months", "Key events"],
        rows: [
          ["SUMMER", "March to mid-June", "Loo, dust storm, sand cyclone"],
          ["RAINY", "Late June to September", "Burst and break of the monsoon"],
          ["AUTUMN", "October to November", "Retreat, Kartik heat"],
          ["WINTER", "December to February", "Mawath, cold wave, frost"],
        ],
      },
      { type: "diagram", diagram: "sun-path", caption: "Drag the date. Watch the sun, the heat and the air pressure." },
      {
        type: "points",
        title: "Why summer is hot: one chain",
        items: [
          "After 21 March the overhead sun seems to move NORTH. On 21 June it stands over the TROPIC OF CANCER (Banswara). This is the APPARENT NORTHWARD MOVEMENT of the sun.",
          "More INSOLATION → temperature UP → air rises → air pressure DOWN → a LOW over the Thar → winds rush in.",
          "The sun heats the ground; the ground then heats the air. So the air is heated mainly from BELOW.",
        ],
      },
      { type: "diagram", diagram: "hot-winds", caption: "See how each one moves." },
      {
        type: "table",
        title: "Three hot-season events",
        head: ["Event", "How it works", "Most in", "Effect on temperature"],
        rows: [
          ["LOO", "Hot dry west wind moving sideways: ADVECTION", "North-west, mainly Barmer", "Raises it"],
          ["DUST STORM (andhi)", "Hot air rises and lifts dust: CONVECTION", "Sri Ganganagar, ~27 days a year", "Lowers it afterwards"],
          ["SAND CYCLONE (bhabhulya)", "Air spins round a very low-pressure centre", "North-west, mainly Bikaner", "Little effect"],
        ],
      },
      {
        type: "table",
        title: "Temperature records",
        head: ["Record", "District", "Place or reason"],
        rows: [
          ["Hottest", "Churu", "Phalodi, 51 °C on 19 May 2016"],
          ["Coolest in summer", "Sirohi", "Mt Abu, because of height"],
          ["Biggest DAILY range", "Jaisalmer", "Sand heats and cools fast"],
          ["Biggest ANNUAL range", "Churu, the most extreme", "Very hot summer and very cold winter"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Daily or annual?",
        text: "Day-night range: JAISALMER. Summer-winter range: CHURU. Read the word in the question twice.",
      },
    ],
  },
  {
    id: "monsoon",
    title: "The monsoon: how it comes",
    blocks: [
      {
        type: "text",
        text: "MONSOON comes from the Arabic word MAUSIM = season. The Arab writer AL-MASUDI used it first for the Indian Ocean winds. It means a SEASONAL REVERSAL OF WINDS: wet south-west winds from the sea in summer, dry north-east winds from the land in winter.",
      },
      { type: "diagram", diagram: "monsoon-map", caption: "Move the date and watch the monsoon travel. Then open the branches.", props: { view: "dates" } },
      {
        type: "points",
        title: "Why it comes: 5 steps",
        items: [
          "The Thar and north-west India become a huge LOW pressure area in summer.",
          "The low-pressure belt called ITCZ shifts NORTH.",
          "SOUTH-EAST TRADE WINDS of the south Indian Ocean CROSS THE EQUATOR to reach it.",
          "The CORIOLIS force turns them to the RIGHT, so they arrive as SOUTH-WEST winds full of moisture.",
          "The EASTERLY JET helps the sudden burst.",
        ],
      },
      {
        type: "table",
        title: "Monsoon calendar",
        head: ["Event", "Date"],
        rows: [
          ["Reaches the Andamans", "~20-22 May"],
          ["Reaches Kerala", "1 June"],
          ["Enters Rajasthan (Banswara-Dungarpur)", "~25 June"],
          ["Covers all India", "~8 July"],
          ["Starts leaving west Rajasthan", "~17 September"],
          ["Has left most of India", "~15 October"],
        ],
      },
      { type: "diagram", diagram: "monsoon-map", caption: "The two branches and what they do to Rajasthan.", props: { view: "branches" } },
      {
        type: "table",
        title: "Two branches",
        head: ["", "Arabian Sea branch", "Bay of Bengal branch"],
        rows: [
          ["Path to Rajasthan", "Kutch, then along the Aravalli to Punjab and Himachal", "Up the Ganga plain, from the east"],
          ["Order", "Arrives FIRST", "Arrives later"],
          ["Rain for Rajasthan", "LITTLE: it runs parallel to the Aravalli", "MOST: mainly east of the Aravalli"],
          ["Local name", "None to remember", "PURVAI (wind from the east)"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "First is not most",
        text: "Arabian Sea branch = FIRST to arrive. Bay of Bengal branch = MAIN source of rain. Rajasthan also gets the monsoon late and loses it first.",
      },
    ],
  },
  {
    id: "rain",
    title: "Rain: where, how much, and gaps",
    blocks: [
      { type: "diagram", diagram: "rain-map", caption: "Rain zones, isohyets and records. Then try the records quiz." },
      {
        type: "table",
        title: "3 rainfall zones",
        head: ["Zone", "Rain", "Area"],
        rows: [
          ["SCANTY", "0-50 cm", "West of the Aravalli"],
          ["MEDIUM", "50-80 cm", "Aravalli + eastern plain"],
          ["HIGHEST", "80-120 cm", "Hadoti, Vagad, Mt Abu"],
        ],
      },
      {
        type: "points",
        title: "Why rain falls from south-east to north-west",
        items: [
          "The south-east is nearer the BAY OF BENGAL branch.",
          "The Hadoti and Vagad hills LIFT the wet air.",
          "The Arabian branch passes the west WITHOUT RISING.",
          "High heat in the west dries up the little rain that falls.",
        ],
      },
      {
        type: "table",
        title: "Isohyets: lines of equal rain",
        head: ["Line", "Its job"],
        rows: [
          ["25 cm isohyet", "Splits the desert into ARID (west) and SEMI-ARID (east)"],
          ["50 cm isohyet", "Runs along the Aravalli, cuts Rajasthan into two nearly equal halves, and is the eastern edge of the Thar"],
        ],
      },
      {
        type: "table",
        title: "Words of the rainy season",
        head: ["Word", "Meaning", "When"],
        rows: [
          ["BURST", "Sudden arrival with heavy rain and thunder", "Late June"],
          ["BREAK", "No rain for 1-3 weeks in mid-season", "July to August"],
          ["RETREAT", "Winds weaken and go back, north-west first", "Mid-September to early October"],
          ["KARTIK HEAT", "Clear sky + damp ground = hot, sticky days", "October"],
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "Rainfall variability",
        text: "How much one year's rain differs from the normal. HIGHEST in JAISALMER, lowest in the south-east. Rule: less rain = more uncertain rain = more droughts. About 90% of the state's rain comes from the south-west monsoon.",
      },
    ],
  },
  {
    id: "winter",
    title: "Winter: mawath, cold wave, isobars",
    blocks: [
      { type: "diagram", diagram: "monsoon-map", caption: "Winter view: follow a western disturbance from the Mediterranean.", props: { view: "winter" } },
      {
        type: "points",
        title: "Mawath, step by step",
        items: [
          "Low-pressure storms are born over the MEDITERRANEAN SEA. They are called WESTERN DISTURBANCES.",
          "The subtropical WESTERLY JET carries them east over Iran, Afghanistan and Pakistan.",
          "They drop light rain on Punjab, Haryana and NORTH-WEST RAJASTHAN, most in Sri Ganganagar, Hanumangarh and Bikaner.",
          "This winter rain is MAWATH. It feeds the RABI crops (wheat, gram, mustard), so it is called GOLDEN DROPS.",
        ],
      },
      {
        type: "table",
        title: "Winter words",
        head: ["Word", "Meaning", "Remember"],
        rows: [
          ["MAWATH", "Winter rain from western disturbances", "Golden drops for wheat"],
          ["COLD WAVE", "Icy wind from the Himalaya and Central Asia after a disturbance passes", "Churu, then Fatehpur (Sikar), Bikaner"],
          ["PALA (frost)", "Temperature falls below 0 °C", "Burns mustard and gram"],
        ],
      },
      {
        type: "table",
        title: "Isobars: lines of equal air pressure",
        head: ["Month", "Temperature", "Pressure over Rajasthan", "Wind"],
        rows: [
          ["JANUARY", "Low", "High: ~1018-1019 mb", "Dry winds blow OUT"],
          ["JULY", "High", "Low: ~997-1000 mb", "Moist winds blow IN"],
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "Coldest place",
        text: "Coldest place in Rajasthan = MT ABU (height). Coldest in the plains = CHURU / FATEHPUR.",
      },
    ],
  },
  {
    id: "mains",
    title: "All 4 systems on one page, and Mains answers",
    blocks: [
      {
        type: "table",
        title: "One area, four names",
        head: ["Area", "General", "Köppen", "Thornthwaite"],
        rows: [
          ["Far west (Jaisalmer, Barmer)", "Arid", "BWhw", "EA'd"],
          ["North (Churu, Hanumangarh)", "Semi-arid", "BShw", "DB'w"],
          ["Aravalli + eastern plain", "Sub-humid to humid", "Cwg", "DA'w"],
          ["Vagad + Hadoti", "Very humid", "Aw", "CA'w"],
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "What is mawath? (15 words)",
        text: "Light winter rain brought to north-west Rajasthan by western disturbances; it waters rabi wheat, hence 'golden drops'.",
      },
      {
        type: "callout",
        tone: "key",
        title: "Branches of the monsoon (50 words)",
        text: "The south-west monsoon has two branches. The Arabian Sea branch enters Rajasthan first through Kutch but runs parallel to the Aravalli, so the west stays dry. The Bay of Bengal branch moves up the Ganga plain as the purvai and gives most rain to eastern and south-eastern Rajasthan.",
      },
      {
        type: "points",
        title: "Climatic regions according to Köppen (plan for 200 words)",
        items: [
          "Intro: Köppen (1918) used vegetation limits set by temperature and rain. Rajasthan has 4 types.",
          "BWhw: hot desert of the far west, under 20 cm, xerophytes, least vegetation.",
          "BShw: steppe west of the Aravalli, 20-40 cm, grasses, animal husbandry. Largest area.",
          "Cwg: east of the Aravalli, dry winter, dry deciduous forest, farming, most people. Most districts.",
          "Aw: savanna of Vagad and Hadoti, 80-120 cm, tall grass and teak.",
          "End: D and E are absent; rain and vegetation rise from north-west to south-east. Add a 4-zone sketch map.",
        ],
      },
    ],
  },
];

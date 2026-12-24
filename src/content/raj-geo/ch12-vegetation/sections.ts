import type { Section } from "@/domain/types";

// Chapter 12 - Vegetation of Rajasthan (F6 Lec 62-67).

export const sections: Section[] = [
  {
    id: "big-picture",
    title: "The whole chapter in two lines",
    blocks: [
      {
        type: "callout",
        tone: "key",
        title: "If you remember nothing else",
        text: "Forest follows RAIN. The wet SOUTH and the ARAVALLI have forest, the dry WEST has almost none. Only 4.84% of Rajasthan is forest cover. UDAIPUR is first, CHURU is last.",
      },
      { type: "diagram", diagram: "rain-forest", caption: "Move the rain slider and watch the forest change. This one picture is half of the chapter." },
      {
        type: "table",
        title: "Record card - learn these first",
        head: ["Record", "Answer"],
        rows: [
          ["Most forest cover, area and %", "UDAIPUR"],
          ["Least forest cover, area and %", "CHURU"],
          ["Most very dense forest", "ALWAR (Sariska)"],
          ["Only evergreen forest", "MOUNT ABU, Sirohi"],
          ["Most teak", "BANSWARA"],
          ["State tree", "KHEJRI"],
          ["State flower", "ROHIDA"],
          ["First state forest policy", "18 February 2010"],
        ],
      },
      {
        type: "table",
        title: "Number card, ISFR 2023",
        head: ["What", "Area, sq km", "Share of the state"],
        rows: [
          ["FOREST COVER", "16,548", "4.84%"],
          ["TREE COVER", "10,841", "3.16%"],
          ["FOREST + TREE", "27,389", "8%"],
          ["RECORDED forest, on paper", "33,014", "9.64%"],
        ],
      },
      {
        type: "mnemonic",
        title: "Four numbers in a ladder",
        text: "4.84 + 3.16 = 8, paper 9.64",
        expand: ["4.84 = forest cover", "3.16 = tree cover", "8 = both together", "9.64 = forest land on paper"],
      },
    ],
  },
  {
    id: "policy",
    title: "Forest policies and targets",
    blocks: [
      { type: "diagram", diagram: "forest-grid", caption: "100 squares = all the land of Rajasthan. Guess how many are green, then check each target." },
      {
        type: "table",
        title: "National and state policy",
        head: ["Policy", "Years", "Target"],
        rows: [
          ["NATIONAL", "1894, 1952, 1988", "33% of land: hills 60%, plains 20%"],
          ["RAJASTHAN", "18 February 2010, then 5 June 2023", "20% of the state under green cover"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "20% is not forest cover",
        text: "The state target counts ALL green cover, also trees on farms. So compare it with 8%, not with 4.84%.",
      },
      {
        type: "points",
        title: "Law and list",
        items: [
          "RAJASTHAN FOREST ACT: 1953",
          "Forest moved from the STATE list to the CONCURRENT list by the 42nd Amendment, 1976",
          "The book calls the 2010 policy the first state forest policy in India",
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "RAS 2016 asked the month",
        text: "First State Forest Policy of Rajasthan: FEBRUARY 2010. The wrong options were other months of 2010 and 2011.",
      },
    ],
  },
  {
    id: "isfr",
    title: "Forest cover, tree cover, forest land",
    blocks: [
      {
        type: "text",
        text: "The FOREST SURVEY OF INDIA (FSI), Dehradun, takes satellite pictures and prints the INDIA STATE OF FOREST REPORT (ISFR) every 2 years. First report: 1987. The latest is the 18th, ISFR 2023.",
      },
      {
        type: "table",
        title: "Four words that sound the same",
        head: ["Word", "Meaning", "Rajasthan"],
        rows: [
          ["FOREST COVER", "1 hectare or more, with crowns over more than 10% of the ground. The owner does not matter", "4.84%"],
          ["TREE COVER", "Small patches under 1 hectare: farms, villages, cities", "3.16%"],
          ["SCRUB", "Crowns cover less than 10%", "1.60%"],
          ["RECORDED FOREST", "Forest land in GOVERNMENT PAPERS, even if no tree stands there", "9.64%"],
        ],
      },
      { type: "diagram", diagram: "forest-sort", caption: "What does each piece of land count as?", props: { set: "count" } },
      {
        type: "callout",
        tone: "trap",
        title: "Paper is bigger than green",
        text: "Recorded forest (9.64%) is about double the forest cover (4.84%). Much 'forest land' has very few trees.",
      },
      {
        type: "callout",
        tone: "fix",
        title: "Name of the office",
        text: "The book writes 'Forest Survey and Research Institute'. The right name is FOREST SURVEY OF INDIA.",
      },
    ],
  },
  {
    id: "density",
    title: "Dense, less dense, open",
    blocks: [
      { type: "text", text: "Stand under the trees and look up. How much sky is hidden by leaves? That share is the CANOPY. It decides the class." },
      { type: "diagram", diagram: "canopy-lab", caption: "Grow the crowns with the slider and see the class change." },
      {
        type: "table",
        title: "Three classes",
        head: ["Class", "Canopy", "Share of the state", "First, second"],
        rows: [
          ["VERY DENSE", "70% or more", "0.07%", "ALWAR, UDAIPUR"],
          ["MODERATELY DENSE", "40 to 70%", "1.24%", "UDAIPUR, PRATAPGARH"],
          ["OPEN", "10 to 40%", "3.53%", "UDAIPUR, BARAN"],
        ],
      },
      {
        type: "mnemonic",
        title: "Canopy steps",
        text: "10 - 40 - 70",
        expand: ["Below 10 = scrub", "10 to 40 = open", "40 to 70 = moderately dense", "70 and more = very dense"],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Alwar only for VERY dense",
        text: "Udaipur is first in everything else. ALWAR is first only in very dense forest, because of SARISKA.",
      },
    ],
  },
  {
    id: "districts",
    title: "First and last districts",
    blocks: [
      { type: "diagram", diagram: "forest-map", caption: "Tap a group or a district. Then start the quiz.", props: { view: "rank" } },
      {
        type: "table",
        title: "Most forest cover",
        head: ["Rank", "By area, sq km", "By %"],
        rows: [
          ["1", "UDAIPUR 2,766", "UDAIPUR 23.60"],
          ["2", "ALWAR 1,199", "PRATAPGARH 22.48"],
          ["3", "PRATAPGARH 997", "SIROHI 17.50"],
          ["4", "CHITTORGARH 988", "KARAULI 15.18"],
        ],
      },
      {
        type: "table",
        title: "Least forest cover",
        head: ["Rank", "By area, sq km", "By %"],
        rows: [
          ["1", "CHURU 63", "CHURU 0.45"],
          ["2", "HANUMANGARH 92", "JODHPUR 0.49"],
          ["3", "JODHPUR 111", "BIKANER 0.86"],
          ["4", "SRI GANGANAGAR 113", "JAISALMER 0.89"],
        ],
      },
      { type: "mnemonic", title: "Top by %", text: "U-P-S-K", expand: ["U = Udaipur", "P = Pratapgarh", "S = Sirohi", "K = Karauli"] },
      { type: "mnemonic", title: "Bottom by %", text: "C-J-B-J", expand: ["C = Churu", "J = Jodhpur", "B = Bikaner", "J = Jaisalmer"] },
      {
        type: "callout",
        tone: "trap",
        title: "Forest fell, green cover rose",
        text: "From 2021 to 2023 FOREST COVER went DOWN by 84 sq km. But FOREST + TREE cover went UP by 394 sq km, the 4th best gain in India. Trees on farms did it.",
      },
      {
        type: "table",
        title: "Change since 2021",
        head: ["What", "District"],
        rows: [
          ["Biggest GAIN", "SIKAR"],
          ["Biggest LOSS", "BARAN, then Pratapgarh"],
        ],
      },
      {
        type: "callout",
        tone: "fix",
        title: "Old district names",
        text: "The report uses the 33 districts from before 2023. On this map Pratapgarh lies between Chittorgarh and Banswara.",
      },
    ],
  },
  {
    id: "recorded",
    title: "Forest on paper: three legal types",
    blocks: [
      {
        type: "table",
        title: "Legal types, 31 March 2024",
        head: ["Type", "Rule in simple words", "Share", "First district"],
        rows: [
          ["RESERVED", "Everything is banned unless allowed. STRICTEST", "36.95%", "UDAIPUR"],
          ["PROTECTED", "Everything is allowed unless banned", "56.43%, the MOST", "BARAN"],
          ["UNCLASSED", "Loose rules", "6.62%", "BIKANER"],
        ],
      },
      { type: "mnemonic", title: "Order", text: "P - R - U", expand: ["Protected 56, the most", "Reserved 37", "Unclassed 7"] },
      {
        type: "callout",
        tone: "fix",
        title: "39.95 or 36.95?",
        text: "The book prints 39.95% for reserved forest in one place. 12,198 out of 33,014 sq km is 36.95%. Use 36.95.",
      },
      {
        type: "callout",
        tone: "update",
        title: "New year, almost the same numbers",
        text: "A later count gives 33,020 sq km, or 9.65%. The order stays the same: Protected, Reserved, Unclassed.",
      },
    ],
  },
  {
    id: "types",
    title: "Five forest types by rain",
    blocks: [
      { type: "diagram", diagram: "forest-map", caption: "Broad belts. Tap a type to see its districts, then start the quiz.", props: { view: "types" } },
      {
        type: "table",
        title: "The five types of the book",
        head: ["Type", "Rain, cm", "Share", "Where"],
        rows: [
          ["SUBTROPICAL EVERGREEN", "150 and more", "1%", "MOUNT ABU only"],
          ["TEAK", "75 to 110", "7%", "VAGAD, south Udaipur, HADOTI"],
          ["DRY DECIDUOUS", "50 to 80", "28%", "MEWAR and the east"],
          ["DHOK, semi-arid", "30 to 60", "58%, the MOST", "Middle ARAVALLI"],
          ["THORNY, desert", "Below 30", "6%", "JAISALMER, BIKANER, BARMER, CHURU"],
        ],
      },
      {
        type: "mnemonic",
        title: "Wet to dry",
        text: "E - T - D - D - T",
        expand: ["E = Evergreen", "T = Teak", "D = Dry deciduous", "D = Dhok", "T = Thorny"],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Most found, most useful, rarest",
        text: "MOST FOUND = dhok. MOST ECONOMIC value = dry deciduous. RAREST = evergreen.",
      },
      { type: "callout", tone: "trap", title: "RAS 2021 asked this", text: "Sub-tropical HILLY forest is in SIROHI. Not in Udaipur or Banswara." },
      {
        type: "callout",
        tone: "fix",
        title: "The survey counts in another way",
        text: "The shares above are from the book. The Forest Survey of India uses other names: there DRY MIXED DECIDUOUS is the largest and pure dhok forest is second. If the question says 'dhok, 58%', it is following the book.",
      },
    ],
  },
  {
    id: "desert-tree",
    title: "How a desert tree lives",
    blocks: [
      { type: "text", text: "A desert plant has one job: do not lose water. Every strange thing about it is an answer to this problem." },
      { type: "diagram", diagram: "khejri-parts", caption: "Tap each part of the khejri and see why it is made that way." },
      {
        type: "table",
        title: "Khejri fact card",
        head: ["Fact", "Answer"],
        rows: [
          ["Status", "STATE TREE, 1983"],
          ["Science name", "Prosopis cineraria"],
          ["Leaves", "LOONG, fodder"],
          ["Pods", "SANGRI, food"],
          ["Worship", "On DUSSEHRA"],
          ["Plan", "Operation KHEJRI, 1991"],
        ],
      },
      { type: "callout", tone: "trap", title: "Two kalpavrikshas", text: "KHEJRI = kalpavriksha of the DESERT. MAHUA = kalpavriksha of the TRIBES." },
    ],
  },
  {
    id: "trees",
    title: "Trees and their uses",
    blocks: [
      {
        type: "table",
        title: "Tree, use and nickname",
        head: ["Tree", "What it gives", "Remember"],
        rows: [
          ["ROHIDA", "Strong wood", "STATE FLOWER 1983; MARU SAGWAN, the desert teak"],
          ["TEAK (sagwan)", "Best furniture", "Most in BANSWARA"],
          ["MAHUA", "Flowers for food and liquor, seeds for oil", "KALPAVRIKSHA of the TRIBES"],
          ["TENDU", "Leaves for BIDI; fruit TIMRU", "NATIONALISED in 1974"],
          ["PALASH (dhak)", "Leaf plates, colour", "FLAME of the FOREST"],
          ["KHAIR", "KATTHA for paan", "Made by the KATHODI tribe"],
          ["SALAR", "Gum", "Aravalli, above 450 m"],
          ["KUMAT", "Edible GUM", "BARMER"],
          ["DHOK", "Fuel wood", "MOST common tree of the hills"],
          ["BAMBOO", "Baskets, poles", "GREEN GOLD; it is a grass"],
          ["SHAHTOOT (mulberry)", "Leaves for SILK worms", "Kota, Udaipur, Banswara"],
        ],
      },
      { type: "diagram", diagram: "forest-sort", caption: "A clue comes. Which tree is it?", props: { set: "trees" } },
      {
        type: "callout",
        tone: "trap",
        title: "Found nowhere else",
        text: "DICLIPTERA ABUENSIS grows only on MOUNT ABU. A plant that lives in one place only is called ENDEMIC.",
      },
      {
        type: "callout",
        tone: "fix",
        title: "Maru sagwan is not sal",
        text: "The book calls sal 'maru sagwan' in one place. MARU SAGWAN = ROHIDA. Sal hardly grows here; the book's tree is SALAR.",
      },
    ],
  },
  {
    id: "grasses",
    title: "Grasses and their animals",
    blocks: [
      {
        type: "table",
        title: "Grass, place and animal",
        head: ["Grass", "Place", "Remember"],
        rows: [
          ["SEVAN", "JAISALMER, Lathi belt", "Best desert fodder; home of the GODAWAN"],
          ["DHAMAN", "Jaisalmer, Barmer, Bikaner", "Rich fodder for milk cattle"],
          ["MOCHIYA", "TAL CHHAPAR, Churu", "Food of the BLACKBUCK"],
          ["BUR", "BIKANER", "Fodder"],
          ["KHAS", "Sawai Madhopur, Bharatpur, Tonk", "Roots give PERFUME and cool screens"],
          ["ANCHA", "KEOLADEO, Bharatpur", "Wetland grass"],
        ],
      },
      { type: "diagram", diagram: "green-map", caption: "Trees and grasses on the map. Tap, then start the quiz.", props: { view: "plants" } },
      {
        type: "mnemonic",
        title: "Two pairs",
        text: "Sevan - Godawan, Mochiya - Blackbuck",
        expand: ["SEVAN: Jaisalmer, godawan", "MOCHIYA: Tal Chhapar, blackbuck"],
      },
    ],
  },
  {
    id: "khejarli",
    title: "Khejarli, 1730",
    blocks: [
      {
        type: "text",
        text: "In 1730 the ruler of Jodhpur needed wood to burn lime for a building. His men came to KHEJARLI village to cut khejri trees. AMRITA DEVI Bishnoi hugged a tree and refused to move. She and 362 others, 363 people in all, gave their lives.",
      },
      {
        type: "table",
        title: "Remember",
        head: ["Point", "Answer"],
        rows: [
          ["Village", "KHEJARLI, near JODHPUR"],
          ["Year", "1730"],
          ["Leader", "AMRITA DEVI Bishnoi"],
          ["Lives given", "363"],
          ["Tree", "KHEJRI"],
        ],
      },
      {
        type: "table",
        title: "Awards",
        head: ["Award", "Started", "For"],
        rows: [
          ["AMRITA DEVI BISHNOI award", "1994", "Village body 1 lakh; individuals 50,000 each"],
          ["INDIRA PRIYADARSHINI VRIKSHAMITRA", "1986", "Tree planting, by the Centre"],
          ["KAILASH SANKHLA award", "2010", "Wildlife; Sankhla is the TIGER MAN of India"],
          ["RAJIV GANDHI environment award", "5 June 2012", "Environment work"],
        ],
      },
      {
        type: "callout",
        tone: "update",
        title: "A law for trees, not passed yet",
        text: "After new protests to save khejri, the RAJASTHAN TREES (PROTECTION) BILL was put before the Assembly on 20 August 2026. It covers 29 kinds of trees, khejri too, on NON-forest land. Till December 2026 it is still a BILL, not an Act.",
      },
    ],
  },
  {
    id: "programmes",
    title: "Tree-planting programmes",
    blocks: [
      {
        type: "table",
        title: "Programme and year",
        head: ["Programme", "Year", "Remember"],
        rows: [
          ["DESERT AFFORESTATION, DDP", "1977-78", "10 desert districts for afforestation, 16 for DDP"],
          ["OPERATION KHEJRI", "1991", "Khejri in desert districts"],
          ["ARAVALLI AFFORESTATION", "1992-2000", "Help from JAPAN, 10 districts"],
          ["FORESTRY + BIODIVERSITY, phase 1", "2003-10", "JAPAN, 18 districts"],
          ["FORESTRY + BIODIVERSITY, phase 2", "2011-22", "JAPAN, 15 districts + 7 sanctuaries"],
          ["NEW FOREST PROJECT", "2023 on", "FRANCE (AFD), 13 eastern districts"],
          ["HARIT RAJASTHAN", "2009", "Mass planting"],
          ["VAN DHAN (state)", "2015", "Income from the forest"],
          ["GHAR GHAR AUSHADHI", "1 August 2021", "Four free herbal plants"],
        ],
      },
      {
        type: "mnemonic",
        title: "Districts go down",
        text: "18 - 15 - 13",
        expand: ["Phase 1 = 18, Japan", "Phase 2 = 15, Japan", "New project = 13, France"],
      },
      {
        type: "callout",
        tone: "trap",
        title: "RAS 2024 trap",
        text: "The wrong statement was 'Phase 2 covers 18 districts and 8 sanctuaries'. Phase 2 = 15 districts and 7 sanctuaries. 18 is phase 1.",
      },
      { type: "mnemonic", title: "Ghar Ghar Aushadhi", text: "T-A-K-G", expand: ["T = Tulsi", "A = Ashwagandha", "K = Kalmegh", "G = Giloy"] },
      {
        type: "callout",
        tone: "update",
        title: "Mission Hariyalo Rajasthan",
        text: "Target: 50 CRORE plants in five years. Reports say 7.22 crore were planted in 2024 and about 11.7 crore in 2025. The 2026 monsoon target was 10 crore.",
      },
      { type: "diagram", diagram: "forest-timeline", caption: "Tap the programmes from oldest to newest.", props: { set: "programmes" } },
    ],
  },
  {
    id: "acts",
    title: "Acts and projects",
    blocks: [
      {
        type: "table",
        title: "Law and year",
        head: ["Act", "Year", "Remember"],
        rows: [
          ["WILDLIFE PROTECTION ACT", "1972", "Big change in 2022"],
          ["FOREST CONSERVATION ACT", "1980", "Changed and RENAMED in 2023"],
          ["ENVIRONMENT PROTECTION ACT", "1986", "After the Bhopal gas tragedy"],
          ["BIOLOGICAL DIVERSITY ACT", "2002", "State rules and Board: 2010"],
        ],
      },
      {
        type: "table",
        title: "Projects",
        head: ["Project", "Year"],
        rows: [
          ["TIGER", "1973"],
          ["CROCODILE", "1975"],
          ["ELEPHANT", "1992"],
          ["GODAWAN, Rajasthan", "2013"],
        ],
      },
      { type: "diagram", diagram: "forest-timeline", caption: "Tap from the oldest to the newest.", props: { set: "laws" } },
      {
        type: "callout",
        tone: "trap",
        title: "2010 comes three times",
        text: "FEBRUARY 2010 = first state forest policy. 2010 = Rajasthan Biological Diversity RULES. 14 SEPTEMBER 2010 = State BIODIVERSITY BOARD, Jaipur. RAS 2016 asked two of them.",
      },
    ],
  },
  {
    id: "places",
    title: "Institutes, parks and valleys",
    blocks: [
      { type: "diagram", diagram: "green-map", caption: "Biological parks, theme parks and institutes. Tap, then start the quiz.", props: { view: "parks" } },
      {
        type: "table",
        title: "Biological parks",
        head: ["Park", "City"],
        rows: [
          ["SAJJANGARH", "UDAIPUR"],
          ["MACHIA", "JODHPUR"],
          ["NAHARGARH", "JAIPUR"],
          ["ABHEDA", "KOTA"],
          ["MARUDHARA", "BIKANER"],
        ],
      },
      {
        type: "table",
        title: "Institutes",
        head: ["Name", "Year", "Place"],
        rows: [
          ["CAZRI", "1959", "JODHPUR"],
          ["AFRI", "1987", "JODHPUR"],
          ["State Biodiversity Board", "2010", "JAIPUR"],
        ],
      },
      {
        type: "table",
        title: "Theme parks and valleys",
        head: ["Name", "Place"],
        rows: [
          ["CACTUS park", "KULDHARA, Jaisalmer"],
          ["OXYGEN park", "KOTA"],
          ["BUTTERFLY park", "UDAIPUR"],
          ["KISHAN BAGH, dune plants", "JAIPUR"],
          ["MONKEY valley", "GALTAJI, Jaipur"],
          ["BUTTERFLY valley", "SMRITI VAN, Jaipur"],
          ["DOG valley", "RANTHAMBORE"],
        ],
      },
      { type: "diagram", diagram: "forest-sort", caption: "Park or valley in, city out.", props: { set: "parks" } },
    ],
  },
  {
    id: "days",
    title: "Important days",
    blocks: [
      {
        type: "table",
        title: "Date and day",
        head: ["Date", "Day"],
        rows: [
          ["2 February", "WORLD WETLANDS DAY"],
          ["21 March", "WORLD FORESTRY DAY"],
          ["22 March", "WORLD WATER DAY"],
          ["22 April", "EARTH DAY"],
          ["22 May", "BIODIVERSITY DAY"],
          ["5 June", "ENVIRONMENT DAY"],
          ["1 to 7 July", "VAN MAHOTSAV"],
          ["16 September", "OZONE DAY"],
          ["First week of October", "WILDLIFE WEEK"],
        ],
      },
      { type: "callout", tone: "trap", title: "21 and 22 March", text: "21 March = FOREST. 22 March = WATER. First the tree, then the water." },
      {
        type: "callout",
        tone: "fix",
        title: "Wildlife Week",
        text: "The book gives a January date in one place. The right answer is the first week of OCTOBER.",
      },
    ],
  },
  {
    id: "revision",
    title: "Two-minute revision",
    blocks: [
      {
        type: "points",
        title: "Numbers",
        items: [
          "Forest 4.84, tree 3.16, both 8, on paper 9.64",
          "Target: state 20, nation 33, hills 60",
          "Very dense 0.07, moderate 1.24, open 3.53",
          "Protected 56, reserved 37, unclassed 7",
        ],
      },
      {
        type: "points",
        title: "Districts",
        items: [
          "Udaipur first, Churu last. Alwar first in very dense",
          "Top %: Udaipur, Pratapgarh, Sirohi, Karauli",
          "Bottom %: Churu, Jodhpur, Bikaner, Jaisalmer",
          "Gain Sikar, loss Baran",
        ],
      },
      {
        type: "points",
        title: "Types and trees",
        items: [
          "Evergreen Abu, teak Banswara, dhok most found, thorny west",
          "Khejri state tree, rohida state flower and maru sagwan, mahua for tribes",
          "Tendu bidi, khair kattha, palash flame, kumat gum",
          "Sevan with godawan, mochiya with blackbuck",
        ],
      },
      {
        type: "points",
        title: "Years",
        items: [
          "Forest Act 1953; policy February 2010 and June 2023",
          "Wildlife 1972, forest 1980, environment 1986, biodiversity 2002",
          "Phases: 18, 15, 13 districts. Khejarli: 1730, 363 lives",
        ],
      },
      { type: "diagram", diagram: "forest-sort", caption: "Last check: the names and years that get mixed up.", props: { set: "mix" } },
    ],
  },
];

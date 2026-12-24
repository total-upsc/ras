import type { Section } from "@/domain/types";

// Chapter 11 - Minerals of Rajasthan (F6 Lec 52-61).

export const sections: Section[] = [
  {
    id: "big-picture",
    title: "The whole chapter in two lines",
    blocks: [
      {
        type: "callout",
        tone: "key",
        title: "If you remember nothing else",
        text: "The ARAVALLI gives METALS (copper, zinc). The SOUTH-EAST gives STONES (Kota stone, sandstone). The NORTH-WEST desert gives ENERGY (oil, gas, lignite) and GYPSUM. Learn a mineral by its ZONE first, then its mine.",
      },
      { type: "diagram", diagram: "ore-birth", caption: "Four stories. Press Next step and watch each kind of mineral being made." },
      {
        type: "table",
        title: "Record card - learn these first",
        head: ["Record", "Answer"],
        rows: [
          ["Rajasthan in VARIETY of minerals", "1st in India"],
          ["Largest lead-zinc mine of India", "RAMPURA-AGUCHA, Bhilwara"],
          ["Oldest zinc mine", "ZAWAR, Udaipur"],
          ["Copper belt", "KHETRI, Jhunjhunu"],
          ["Most marble / most famous marble", "RAJSAMAND / MAKRANA"],
          ["First oil field", "MANGALA, Barmer"],
          ["Only coal of Rajasthan", "LIGNITE; most in BARMER"],
          ["Refinery", "PACHPADRA, Balotra"],
        ],
      },
      {
        type: "table",
        title: "Nicknames",
        head: ["Name", "Who"],
        rows: [
          ["MUSEUM of minerals", "RAJASTHAN"],
          ["STOREHOUSE of minerals", "ARAVALLI"],
          ["MICA city", "BHILWARA"],
          ["GRANITE city", "JALORE"],
          ["MARBLE city", "MAKRANA"],
        ],
      },
    ],
  },
  {
    id: "basics",
    title: "Mineral, ore and Rajasthan's rank",
    blocks: [
      {
        type: "text",
        text: "A MINERAL is a natural substance with a fixed make-up. An ORE is rock from which we can take out metal at a PROFIT. So every ore has minerals, but every rock with a mineral is not an ore.",
      },
      {
        type: "table",
        title: "Rajasthan's rank in India",
        head: ["In what", "Rank", "Who is ahead"],
        rows: [
          ["VARIETY", "1st", "Nobody"],
          ["NON-METALLIC minerals", "1st", "Nobody"],
          ["STORAGE", "2nd", "Jharkhand"],
          ["PRODUCTION", "3rd", "Odisha, Chhattisgarh"],
        ],
      },
      { type: "mnemonic", title: "Rank line", text: "V S P = 1 2 3", expand: ["Variety 1st", "Storage 2nd", "Production 3rd"] },
      {
        type: "callout",
        tone: "update",
        title: "Two counts of minerals",
        text: "Book and Mineral Policy 2024: 58 produced = 22 MAJOR + 36 MINOR (book: 81 found). Economic Review 2025-26: 82 found, 57 produced. In a test, pick the pair that is in the options.",
      },
      {
        type: "table",
        title: "Who controls it?",
        head: ["Type", "Control", "Examples"],
        rows: [
          ["MAJOR mineral", "CENTRE makes the rules (MMDR Act, 1957)", "Lead-zinc, copper, limestone for cement"],
          ["MINOR mineral", "STATE makes the rules", "Marble, granite, sandstone, sand, gypsum"],
        ],
      },
    ],
  },
  {
    id: "types",
    title: "Types of minerals",
    blocks: [
      {
        type: "table",
        title: "Four boxes",
        head: ["Box", "Minerals"],
        rows: [
          ["METAL, FERROUS (iron family)", "Iron, manganese, cobalt, chromite, nickel, tungsten"],
          ["METAL, NON-FERROUS", "Copper, lead, zinc, tin, gold, silver, bauxite"],
          ["NON-METAL", "Mica, gypsum, limestone, rock phosphate, marble, asbestos, clays, salt"],
          ["ENERGY", "Petroleum, gas, lignite, uranium, thorium"],
        ],
      },
      {
        type: "mnemonic",
        title: "Ferrous list",
        text: "K-2L-M-N-T",
        expand: ["K = Kobalt (cobalt)", "2L = Loha (iron) and chromite", "M = Manganese", "N = Nickel", "T = Tungsten"],
      },
      { type: "diagram", diagram: "mineral-sort", caption: "Send each mineral to its box.", props: { set: "types" } },
      {
        type: "callout",
        tone: "trap",
        title: "Zinc is not ferrous",
        text: "Zinc protects iron from rust, so it feels like the iron family. But zinc, copper and lead are NON-ferrous.",
      },
    ],
  },
  {
    id: "copper",
    title: "Copper",
    blocks: [
      {
        type: "text",
        text: "Copper lies at the NORTH end of the Aravalli. Ore: CHALCOPYRITE. The KHETRI belt in Jhunjhunu is the heart, worked by Hindustan Copper Ltd (HCL, 1967).",
      },
      { type: "diagram", diagram: "mineral-map", caption: "Metals hug the Aravalli. Tap a mark, then start the quiz.", props: { view: "metal" } },
      {
        type: "table",
        title: "Copper places",
        head: ["District", "Mines"],
        rows: [
          ["JHUNJHUNU", "KHETRI, KOLIHAN, Chandmari, Akawali, MADAN-KUDAN"],
          ["SIKAR", "Banno ki Dhani, Baleshwar"],
          ["ALWAR", "KHO-DARIBA, Bhagoni"],
          ["CHURU", "BIDASAR"],
          ["BHILWARA", "Devtalai, Pur-Dariba"],
          ["SIROHI", "BASANTGARH"],
          ["SALUMBAR", "ANJANI"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Store and output are different",
        text: "Rajasthan has the LARGEST copper ore store of India (about 54%). But MADHYA PRADESH gives more output. Rajasthan is 2nd.",
      },
      {
        type: "callout",
        tone: "trap",
        title: "Four Daribas",
        text: "KHO-Dariba (Alwar) = copper. PUR-Dariba (Bhilwara) = copper. RAJPURA-Dariba (Rajsamand) = lead-zinc. Look at the FIRST word.",
      },
    ],
  },
  {
    id: "iron",
    title: "Iron and manganese",
    blocks: [
      {
        type: "table",
        title: "Iron ore",
        head: ["District", "Mines"],
        rows: [
          ["JAIPUR", "MORIJA-BANOLA"],
          ["DAUSA", "NEEMLA-RAISELA"],
          ["SIKAR", "DABLA"],
          ["KARAULI", "LILOTI, Dedrauli"],
          ["UDAIPUR", "NATHRA KI PAL, Thur-Hunder"],
          ["BHILWARA", "Pur-Banera, Tiranga"],
          ["BUNDI", "Indergarh"],
        ],
      },
      { type: "text", text: "Iron ore has two main types here: HEMATITE (red) and MAGNETITE (black, the best, with the most iron)." },
      {
        type: "table",
        title: "Manganese ore",
        head: ["District", "Mines"],
        rows: [
          ["BANSWARA (1st)", "LILWANI, KALAKHUNTA, TALWARA, NARADIYA, TIMMAMORI, Itala, Tambesra"],
          ["RAJSAMAND", "Negdiya"],
          ["UDAIPUR", "Choti Sar, Badi Sar"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Asked twice in RAS",
        text: "2013: which is NOT an iron area - Morija, Dabla, Neemla, TALWARA? Talwara is MANGANESE. 2023: Kalakhunta, Lilwani, Naradiya, Timmamori = MANGANESE.",
      },
      {
        type: "mnemonic",
        title: "Manganese = Banswara",
        text: "Lila Kala Tala Naradiya",
        expand: ["Lila = Lilwani", "Kala = Kalakhunta", "Tala = Talwara", "Naradiya, and Timmamori comes last"],
      },
    ],
  },
  {
    id: "zinc",
    title: "Lead, zinc and silver",
    blocks: [
      {
        type: "text",
        text: "Lead (GALENA) and zinc (SPHALERITE) are found TOGETHER. SILVER comes out with them. This is Rajasthan's biggest metal treasure: about 89% of India's lead-zinc store.",
      },
      {
        type: "table",
        title: "Mines, middle of the Aravalli",
        head: ["Mine", "District", "Remember"],
        rows: [
          ["RAMPURA-AGUCHA", "BHILWARA", "LARGEST of India"],
          ["RAJPURA-DARIBA, SINDESAR KHURD", "RAJSAMAND", "Zinc with silver"],
          ["ZAWAR", "UDAIPUR", "OLDEST"],
          ["KAYAR", "AJMER", "Newer mine"],
        ],
      },
      {
        type: "table",
        title: "From mine to metal",
        head: ["Place", "What"],
        rows: [
          ["DEBARI, Udaipur", "First zinc smelter of Hindustan Zinc (HZL, 1966)"],
          ["CHANDERIYA, Chittorgarh", "Lead-zinc smelter; silver is recovered from its lead"],
          ["RAJPURA-DARIBA, Rajsamand", "Newer smelter, 2010"],
        ],
      },
      {
        type: "callout",
        tone: "fix",
        title: "Chanderiya: 1991 or 2005?",
        text: "The book says 2005 with British help. The first smelter there opened in 1991 with British help; the big zinc smelter was added in 2005. If the options have only 2005, choose 2005.",
      },
      { type: "mnemonic", title: "Large, middle, old", text: "AGUCHA - DARIBA - ZAWAR", expand: ["North to south: Bhilwara, Rajsamand, Udaipur"] },
    ],
  },
  {
    id: "rare",
    title: "Tungsten and gold",
    blocks: [
      {
        type: "table",
        title: "Tungsten (wolframite)",
        head: ["District", "Place"],
        rows: [
          ["NAGAUR", "DEGANA, Rewat hill"],
          ["SIROHI", "BALDA, Abu-Revdar"],
          ["PALI", "Nana Karab"],
        ],
      },
      { type: "text", text: "Tungsten melts at a very high heat, so it was used in bulb wires and is used in hard steel and cutting tools." },
      {
        type: "callout",
        tone: "update",
        title: "Degana is closed now",
        text: "Degana and Balda were the working tungsten mines. Both are CLOSED because the ore was too thin. New tungsten blocks are offered for auction again.",
      },
      {
        type: "callout",
        tone: "fix",
        title: "Lithium at Degana?",
        text: "News in 2023 said a big lithium store was found at Degana. The Geological Survey of India (GSI) did NOT confirm it. Degana = TUNGSTEN.",
      },
      {
        type: "table",
        title: "Gold",
        head: ["District", "Place"],
        rows: [
          ["BANSWARA", "ANANDPURA-BHUKIA, JAGPURA-BHUKIA"],
          ["DAUSA", "Dhani-Basri, with copper"],
          ["ALWAR", "Khera-Mundiawas, with copper"],
          ["SIKAR", "Dokan, with copper"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Found is not mined",
        text: "The Bhukia-Jagpura lease was auctioned in 2024, but production of gold from it is still NIL in the latest reports.",
      },
      { type: "diagram", diagram: "mineral-sort", caption: "Mine name in, metal out. Wrong ones come back.", props: { set: "metals" } },
    ],
  },
  {
    id: "stones",
    title: "Stones: marble, granite, sandstone",
    blocks: [
      {
        type: "text",
        text: "Heat and pressure cook LIMESTONE into MARBLE. That is why marble lies along the Aravalli, where mountains once squeezed the rock.",
      },
      {
        type: "table",
        title: "Stones and places",
        head: ["Stone", "Rock type", "Place"],
        rows: [
          ["MARBLE", "Metamorphic", "Most: RAJSAMAND. Best known: MAKRANA"],
          ["GRANITE", "Igneous", "JALORE, Barmer, Sirohi, Pali"],
          ["SANDSTONE", "Sedimentary", "DHOLPUR, Karauli, BANSI PAHADPUR (Bharatpur), Jodhpur"],
          ["KOTA STONE", "Sedimentary limestone", "RAMGANJ MANDI (Kota), Jhalawar"],
          ["SLATE", "Metamorphic", "ALWAR, Ajmer"],
        ],
      },
      { type: "diagram", diagram: "mineral-map", caption: "Every stone has a home. Tap to learn, then start the quiz.", props: { view: "stone" } },
      {
        type: "callout",
        tone: "trap",
        title: "Most is not the same as best",
        text: "MOST marble = Rajsamand. MOST FAMOUS marble = Makrana (Taj Mahal, Victoria Memorial). Read the word in the question.",
      },
      {
        type: "callout",
        tone: "fix",
        title: "Kota stone is not sandstone",
        text: "It is a fine LIMESTONE that splits into flat slabs. It belongs to the Vindhyan rocks.",
      },
    ],
  },
  {
    id: "marble-colours",
    title: "Marble by colour",
    blocks: [
      { type: "diagram", diagram: "marble-slabs", caption: "Tap a slab to see its home. Then play: which place sends this colour?" },
      {
        type: "table",
        title: "Seven colours, seven places",
        head: ["Colour", "Place"],
        rows: [
          ["WHITE", "MAKRANA (Didwana-Kuchaman)"],
          ["BLACK", "BHAINSLANA (Jaipur side)"],
          ["YELLOW", "JAISALMER"],
          ["ALMOND", "JODHPUR"],
          ["GREEN", "RISHABHDEV (Udaipur), Dungarpur"],
          ["PINK", "BABARMAL (Udaipur)"],
          ["SATRANGI, 7 colours", "KHANDRA (Pali)"],
        ],
      },
      {
        type: "mnemonic",
        title: "Two hooks",
        text: "Bhains is black, Babar is pink",
        expand: ["BHAINS (buffalo) is black = Bhainslana", "BABARmal = pink", "Jaisalmer = golden fort = yellow"],
      },
    ],
  },
  {
    id: "limestone-gypsum",
    title: "Limestone and gypsum",
    blocks: [
      {
        type: "table",
        title: "Limestone: three grades",
        head: ["Grade", "Place", "Use"],
        rows: [
          ["STEEL", "SANU, Jaisalmer", "Steel plants"],
          ["CHEMICAL", "GOTAN (Nagaur), BILARA (Jodhpur)", "Lime, chemicals"],
          ["CEMENT", "NIMBAHERA (Chittorgarh), LAKHERI (Bundi)", "Cement"],
        ],
      },
      { type: "text", text: "Most limestone is mined in JODHPUR by the book. Lakheri has one of the oldest cement plants of India." },
      {
        type: "table",
        title: "Gypsum",
        head: ["District", "Place"],
        rows: [
          ["BIKANER (1st)", "JAMSAR, LUNKARANSAR"],
          ["NAGAUR", "GOTH MANGLOD"],
          ["BARMER", "Kawas, Uttarlai"],
          ["JAISALMER", "Mohangarh"],
        ],
      },
      {
        type: "text",
        text: "Gypsum is left behind when salty water dries up, so it lies in the DESERT. It is used in cement, plaster of Paris and to cure alkaline soil. Its clear crystal form is SELENITE.",
      },
      {
        type: "callout",
        tone: "trap",
        title: "Asked in 2013 and 2016",
        text: "GOTH MANGLOD = GYPSUM (2013). 'Gypsum - PALANA' was the WRONG pair of 2016: Palana gives LIGNITE.",
      },
    ],
  },
  {
    id: "industrial",
    title: "Phosphate, pyrite, mica, asbestos",
    blocks: [
      { type: "diagram", diagram: "mineral-map", caption: "Minerals that factories need. Tap a mark, then start the quiz.", props: { view: "industry" } },
      {
        type: "table",
        title: "Place and use",
        head: ["Mineral", "Main place", "Use"],
        rows: [
          ["ROCK PHOSPHATE", "JHAMAR KOTRA (Udaipur)", "Fertiliser"],
          ["PYRITE", "SALADIPURA (Sikar)", "Sulphuric acid"],
          ["MICA", "BHILWARA: Danta, Bhunas, Tunka", "Electric insulation"],
          ["ASBESTOS", "KHERWARA, Rishabhdev (Udaipur)", "Fire-proof sheets"],
          ["SOAPSTONE (talc)", "Deopura-Saloj (Udaipur)", "Powder"],
          ["FELDSPAR", "AJMER, then Bhilwara", "Ceramics"],
          ["FLUORITE", "MANDO KI PAL (Dungarpur)", "Steel, chemicals"],
          ["SILICA SAND", "BADODIYA (Bundi)", "Glass"],
        ],
      },
      {
        type: "table",
        title: "More rock phosphate places",
        head: ["District", "Place"],
        rows: [
          ["UDAIPUR", "Jhamar Kotra, DAKAN KOTRA, KHARBARIYON KA GURA"],
          ["JAISALMER", "BIRMANIYA, LATHI, FATEHGARH"],
          ["BANSWARA", "SALLOPAT"],
        ],
      },
      {
        type: "callout",
        tone: "update",
        title: "RAS Prelims 2026 asked this",
        text: "Rock phosphate centres: Dakan Kotra + Kharbariyon ka Gura, and Sallopat + Fatehgarh, were right in the model key of December 2026. Check the final key when it comes.",
      },
      {
        type: "callout",
        tone: "trap",
        title: "Asbestos in RAS papers",
        text: "2021: ASBESTOS - KHERWARA was the right pair. 2024: ARJUNPURA and PIPARDA are asbestos places.",
      },
      { type: "diagram", diagram: "mineral-sort", caption: "Place name in, mineral out.", props: { set: "industry" } },
    ],
  },
  {
    id: "gems",
    title: "Gems and special minerals",
    blocks: [
      { type: "diagram", diagram: "mineral-map", caption: "Gems, clays and special minerals. Tap, then start the quiz.", props: { view: "gems" } },
      {
        type: "table",
        title: "Learn these pairs",
        head: ["Mineral", "Place"],
        rows: [
          ["GARNET", "RAJMAHAL (Tonk); SARWAR, JANAKPURA (Ajmer)"],
          ["EMERALD (panna)", "KALAGUMAN, DEVGARH (Rajsamand); BUBANI (Ajmer)"],
          ["WOLLASTONITE", "BELKA PAHAR (Sirohi)"],
          ["JASPER", "Jaisalmer, Jodhpur"],
          ["OCHRE (geru)", "CHITTORGARH"],
          ["URANIUM", "ROHIL-KHANDELA (Sikar), UMRA (Udaipur), KURADIYA"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Janakpura + Sarwar",
        text: "RAS 2016 asked what these mines give. Answer: GARNET, not emerald. Emerald is Kalaguman and Bubani.",
      },
      { type: "mnemonic", title: "3 B minerals", text: "B-B-B", expand: ["BENTONITE = Barmer", "BERYLLIUM = Udaipur", "BAUXITE = Kota, Baran"] },
    ],
  },
  {
    id: "clays",
    title: "Clays and potash",
    blocks: [
      {
        type: "table",
        title: "Clay and place",
        head: ["Clay", "Place", "Use"],
        rows: [
          ["BALL clay", "BIKANER", "Pottery"],
          ["CHINA clay", "BIKANER", "Cups, tiles"],
          ["FIRE clay", "KOLAYAT (Bikaner), Bhilwara", "Furnace bricks"],
          ["MULTANI MITTI", "BARMER", "Face packs, oil cleaning"],
          ["BENTONITE", "BARMER", "Oil-well drilling mud"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Bikaner or Barmer?",
        text: "Cup-and-pot clays (ball, china, fire) = BIKANER. Multani mitti and bentonite = BARMER.",
      },
      {
        type: "text",
        text: "POTASH is a fertiliser that India buys from other countries. A huge salt bed lies deep under HANUMANGARH, SRI GANGANAGAR and BIKANER, in the Bikaner-Nagaur basin.",
      },
      {
        type: "callout",
        tone: "update",
        title: "Potash: big store, no mining yet",
        text: "Rajasthan has about 94% of India's potash resources but production is NIL. The first two potash blocks, near SATIPURA in Hanumangarh, were auctioned in 2025. More are on offer in 2026.",
      },
    ],
  },
  {
    id: "share",
    title: "Who is almost the only one?",
    blocks: [
      {
        type: "text",
        text: "For some minerals Rajasthan has nearly all of India's store. Guess first, then look. A number you guessed wrong is a number you remember.",
      },
      { type: "diagram", diagram: "mineral-share", caption: "Guess Rajasthan's share of India's resources, then see the real bar." },
      {
        type: "callout",
        tone: "trap",
        title: "RAS 2018: sole producer",
        text: "Rajasthan is almost the SOLE producer of LEAD-ZINC, SELENITE and WOLLASTONITE. COPPER is not in this list, because MP and Jharkhand also mine it.",
      },
      {
        type: "callout",
        tone: "fix",
        title: "Store or output?",
        text: "These shares are of the RESOURCES in the ground (Indian Bureau of Mines, 2020), not of yearly production. Potash is 94% of the store and 0 of the output.",
      },
      {
        type: "table",
        title: "Also called monopoly in the book",
        head: ["Mineral", "Place"],
        rows: [
          ["GARNET", "Tonk, Ajmer"],
          ["JASPER", "Jaisalmer, Jodhpur"],
          ["EMERALD", "Rajsamand, Ajmer"],
          ["OCHRE", "Chittorgarh"],
        ],
      },
    ],
  },
  {
    id: "oil",
    title: "Petroleum",
    blocks: [
      {
        type: "text",
        text: "Oil is born in old sea mud and floats UP through sandstone, because oil is lighter than water. It stops only under a hard CAP ROCK. Companies drill at the top of that arch.",
      },
      { type: "diagram", diagram: "oil-trap", caption: "Pick a place and drill. Where is the oil?" },
      { type: "diagram", diagram: "mineral-map", caption: "The four basins and the main fields. Tap, then start the quiz.", props: { view: "energy" } },
      {
        type: "table",
        title: "Four basins, 14 districts, 1.5 lakh sq km",
        head: ["Basin", "Districts", "Fields"],
        rows: [
          ["1 BARMER-SANCHORE (most oil)", "Barmer, Jalore, Balotra", "MANGALA, BHAGYAM, AISHWARYA, Saraswati, Raageshwari"],
          ["2 JAISALMER", "Jaisalmer", "Baghewala, Sadhewala, Tanot, Chinnewala"],
          ["3 BIKANER-NAGAUR", "Bikaner, Nagaur, Sri Ganganagar, Hanumangarh, Churu", "Poonam; heavy oil"],
          ["4 VINDHYAN", "Kota, Bundi, Baran, Jhalawar, Bhilwara, Chittorgarh", "Still searching"],
        ],
      },
      { type: "mnemonic", title: "Jaisalmer fields", text: "B-S-T-C", expand: ["B = Baghewala", "S = Sadhewala", "T = Tanot", "C = Chinnewala"] },
      {
        type: "table",
        title: "Mangala dates",
        head: ["Date", "What"],
        rows: [
          ["2004", "Oil FOUND"],
          ["29 August 2009", "Oil production STARTED"],
        ],
      },
      {
        type: "callout",
        tone: "update",
        title: "Share of India's crude",
        text: "Book: about 15%. Economic Review 2025-26: about 12%, because output falls every year as the Barmer fields get old.",
      },
      {
        type: "callout",
        tone: "trap",
        title: "RAS 2018: which is not an oil field?",
        text: "Aishwarya, Mangala, GANGA, Saraswati. GANGA is the odd one. Rajasthan's fields have goddess names, but Ganga is not one of them.",
      },
    ],
  },
  {
    id: "gas",
    title: "Natural gas",
    blocks: [
      {
        type: "table",
        title: "Gas fields",
        head: ["District", "Fields"],
        rows: [
          ["BARMER (1st)", "GUDA MALANI: Raageshwari"],
          ["JAISALMER (2nd)", "MANIHARI TIBBA, TANOT, DANDEWALA, Ghotaru, Gumanwala, Ramgarh"],
        ],
      },
      { type: "text", text: "Gas is lighter than oil, so it sits at the very TOP of the arch, above the oil." },
      {
        type: "callout",
        tone: "trap",
        title: "First and most are different",
        text: "FIRST gas site by the book = MANIHARI TIBBA, Jaisalmer. MOST gas now = BARMER. RAMGARH (Jaisalmer) has a power plant that runs on gas.",
      },
    ],
  },
  {
    id: "coal",
    title: "Coal: only lignite",
    blocks: [
      {
        type: "text",
        text: "Coal is old forest pressed under the ground. More time and pressure means more CARBON. Rajasthan's coal is young (Tertiary age), so it stopped at LIGNITE, the brown coal.",
      },
      { type: "diagram", diagram: "coal-ladder", caption: "Bury the forest deeper. Watch peat turn into anthracite." },
      {
        type: "table",
        title: "Lignite places",
        head: ["District", "Mines"],
        rows: [
          ["BARMER (1st)", "KAPURDI, JALIPA, GIRAL, Bhadresh"],
          ["BIKANER (2nd)", "PALANA, BARSINGSAR, GURHA, Beethnok, Kesardesar"],
          ["NAGAUR (3rd)", "MERTA, KASNAU, MATASUKH"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "RAS 2024 had two good options",
        text: "'Most important lignite places': the key was KAPURDI, MERTA, KASNAU. The options with Palana also had AGUCHA (zinc) or JAGPURA (gold). Check every name in a group.",
      },
      {
        type: "callout",
        tone: "fix",
        title: "3rd or 2nd in India?",
        text: "In OUTPUT the book order is Tamil Nadu, Gujarat, Rajasthan (3rd). In STORE, Rajasthan is 2nd after Tamil Nadu, because of Barmer.",
      },
      { type: "diagram", diagram: "mineral-sort", caption: "Oil, gas, lignite or uranium?", props: { set: "energy" } },
    ],
  },
  {
    id: "refinery",
    title: "Pachpadra refinery",
    blocks: [
      {
        type: "table",
        title: "Fact card",
        head: ["Fact", "Answer"],
        rows: [
          ["Place", "PACHPADRA, BALOTRA (earlier Barmer)"],
          ["Company", "HRRL = HPCL 74% + Rajasthan 26%"],
          ["Capacity", "9 MMTPA (million tonnes a year)"],
          ["Fuel", "BS-VI"],
          ["Work started", "16 January 2018"],
          ["Cost now", "Rs 79,459 crore"],
        ],
      },
      {
        type: "callout",
        tone: "update",
        title: "It is running now",
        text: "Commercial operations began on 22 June 2026 and the Prime Minister dedicated it on 4 July 2026. A fire in April 2026 had delayed it. Older cost figures, Rs 43,129 crore and Rs 72,937 crore, are out of date.",
      },
      { type: "mnemonic", title: "Share", text: "74 + 26 = 100", expand: ["HPCL has the big share, 74", "The State has 26"] },
    ],
  },
  {
    id: "policy",
    title: "Policies and institutions",
    blocks: [
      { type: "text", text: "First mineral policy of Rajasthan: 1978. Latest: December 2024 (9 December in the book)." },
      {
        type: "table",
        title: "Mineral Policy 2024: targets",
        head: ["Target", "Now", "2029-30", "2046-47"],
        rows: [
          ["Mining area of the state", "0.68%", "1%", "2%"],
          ["Share in the state economy", "3.4%", "5%", "8%"],
          ["Minerals produced", "58", "-", "70"],
          ["Jobs", "-", "50 lakh", "1 crore"],
        ],
      },
      { type: "mnemonic", title: "Two ladders", text: "0.68 - 1 - 2 and 3.4 - 5 - 8", expand: ["AREA: 0.68, 1, 2", "ECONOMY: 3.4, 5, 8"] },
      {
        type: "callout",
        tone: "update",
        title: "M-Sand: 25% going to 50%",
        text: "M-SAND is sand made by crushing stone, so rivers are saved. Standard: IS 383. The 2024 policy started with 25% in government works and goes up to 50% by 2028-29.",
      },
      {
        type: "table",
        title: "Institutions",
        head: ["Body", "Year", "Place"],
        rows: [
          ["HZL, Hindustan Zinc", "1966", "UDAIPUR; first smelter DEBARI"],
          ["HCL, Hindustan Copper", "1967", "KHETRI"],
          ["RSMML, state company", "1974", "UDAIPUR"],
          ["HRRL refinery", "Work from 2018", "PACHPADRA"],
        ],
      },
      { type: "diagram", diagram: "mineral-timeline", caption: "Tap the events from oldest to newest." },
      {
        type: "callout",
        tone: "update",
        title: "Rare earths at Siwana",
        text: "Rare earth elements are used in phones, motors and magnets. The SIWANA hills (Balotra) are being explored for them. This is search, not mining.",
      },
    ],
  },
  {
    id: "revision",
    title: "Two-minute revision",
    blocks: [
      {
        type: "points",
        title: "Metals",
        items: [
          "COPPER: Khetri, Kolihan, Kho-Dariba, Bidasar, Basantgarh",
          "ZINC: Rampura-Agucha (largest), Rajpura-Dariba, Zawar (oldest)",
          "IRON: Morija-Banola, Neemla-Raisela, Dabla, Liloti, Nathra ki Pal",
          "MANGANESE and GOLD: Banswara. TUNGSTEN: Degana, closed",
        ],
      },
      {
        type: "points",
        title: "Stones",
        items: ["Most marble Rajsamand, famous Makrana", "Granite Jalore, slate Alwar, Kota stone Ramganj Mandi", "Red stone Dholpur, Bansi Pahadpur"],
      },
      {
        type: "points",
        title: "Industry",
        items: [
          "Gypsum: Jamsar, Goth Manglod. Phosphate: Jhamar Kotra. Pyrite: Saladipura",
          "Mica: Bhilwara. Asbestos: Kherwara. Garnet: Rajmahal. Emerald: Kalaguman",
          "Ball, china and fire clay: Bikaner. Multani mitti, bentonite: Barmer",
        ],
      },
      {
        type: "points",
        title: "Energy",
        items: [
          "Oil: Mangala, found 2004, started 29 August 2009",
          "Gas: Guda Malani; first Manihari Tibba. Lignite: Barmer, Bikaner, Nagaur",
          "Refinery: Pachpadra, 74 : 26, 9 MMTPA, running since 2026",
        ],
      },
      { type: "diagram", diagram: "mineral-sort", caption: "Last check: all the names RAS likes to mix up.", props: { set: "mix" } },
    ],
  },
];

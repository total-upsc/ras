import type { Section } from "@/domain/types";

// Chapter 10 - Soils of Rajasthan (F6 Lec 51-52).

export const sections: Section[] = [
  {
    id: "big-picture",
    title: "The whole chapter in two lines",
    blocks: [
      {
        type: "callout",
        tone: "key",
        title: "If you remember nothing else",
        text: "WEST of the Aravalli the soil is SANDY and thirsty. The EAST has fertile ALLUVIUM, HADOTI has BLACK cotton soil and VAGAD has RED soil. Big problems: WIND erosion in the west, SEM and SALT in canal areas, RAVINES along the Chambal.",
      },
      { type: "diagram", diagram: "soil-map", caption: "Tap a soil or a district. Then start the quiz.", props: { view: "general" } },
      {
        type: "table",
        title: "Record card - learn these first",
        head: ["Record", "Soil"],
        rows: [
          ["Most found in Rajasthan (general)", "SANDY"],
          ["Most found in Rajasthan (USDA)", "ENTISOL, then ARIDISOL"],
          ["Most found in India", "ALLUVIAL"],
          ["Most fertile", "ALLUVIAL"],
          ["Least productive", "SALINE"],
          ["Holds the most water", "BLACK"],
          ["Main cause of erosion in Rajasthan", "WIND"],
        ],
      },
      {
        type: "table",
        title: "Number card",
        head: ["Fact", "Value", "Fact", "Value"],
        rows: [
          ["India, ICAR", "8 main + 27 sub", "World, USDA", "12 orders"],
          ["Rajasthan, Agriculture Dept", "14 types", "Rajasthan, scientific", "5 orders"],
          ["Minerals", "45%", "Water, air", "25%, 25%"],
          ["Organic matter", "5%", "Soil Health Card", "19 Feb 2015"],
        ],
      },
    ],
  },
  {
    id: "what-is-soil",
    title: "What soil is made of",
    blocks: [
      { type: "text", text: "Soil is the loose top layer of the earth: broken rock mixed with dead plants, water and air. The study of soil is PEDOLOGY." },
      { type: "diagram", diagram: "soil-mix", caption: "Guess the recipe. Use + and - until the total is 100, then check." },
      {
        type: "table",
        title: "Four parts of soil",
        head: ["Part", "Share", "What it does"],
        rows: [
          ["MINERALS", "45%", "Come from the parent rock: sand, silt, clay"],
          ["WATER", "25%", "Sits in the gaps, carries food to roots"],
          ["AIR", "25%", "Fills the other gaps, lets roots breathe"],
          ["ORGANIC", "5%", "HUMUS from dead plants and animals; gives fertility"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Half solid, half gaps",
        text: "Solids are 45 + 5 = 50%. Gaps are 25 + 25 = 50%. Organic matter is only 5% but decides fertility.",
      },
    ],
  },
  {
    id: "profile",
    title: "Soil layers",
    blocks: [
      { type: "text", text: "Cut the ground straight down and you see layers, like a layered cake. This cut is the SOIL PROFILE and each layer is a HORIZON." },
      { type: "diagram", diagram: "soil-profile", caption: "Tap each layer. Then wash away the top soil and see what happens." },
      {
        type: "table",
        title: "Top to bottom",
        head: ["Layer", "Name", "Remember"],
        rows: [
          ["A", "TOP SOIL", "Dark, HUMUS and roots; most fertile; erosion takes this first"],
          ["B", "SUBSOIL", "Clay and minerals WASHED DOWN from A"],
          ["C", "BROKEN ROCK", "Weathered pieces of the parent rock"],
          ["D", "BEDROCK", "Solid PARENT rock; decides the minerals"],
        ],
      },
      { type: "callout", tone: "fix", title: "D or R?", text: "Many science books call the bedrock R. Your book calls it D. Both mean the solid parent rock." },
    ],
  },
  {
    id: "texture",
    title: "Sand, silt and clay",
    blocks: [
      {
        type: "text",
        text: "Grain SIZE decides how soil behaves. Fill one glass with marbles and one with flour, then pour water. Water runs through marbles and stays in flour.",
      },
      { type: "diagram", diagram: "soil-water", caption: "Pour the water, then wait three hot days. Which plant lives?" },
      {
        type: "table",
        title: "Three grains",
        head: ["Grain", "Size", "Water", "Soil"],
        rows: [
          ["SAND", "Biggest", "Drains fast", "Sandy: THIRSTY soil"],
          ["SILT", "Middle", "Holds some", "Alluvial has a good mix"],
          ["CLAY", "Finest", "Holds the most", "BLACK soil"],
        ],
      },
      { type: "mnemonic", title: "Big to small", text: "SA - SI - C", expand: ["SA = Sand, biggest", "SI = Silt, middle", "C = Clay, finest"] },
    ],
  },
  {
    id: "classify",
    title: "How soils are classified",
    blocks: [
      {
        type: "table",
        title: "Who counts what",
        head: ["Area", "By", "Count"],
        rows: [
          ["INDIA", "ICAR, New Delhi, 1929", "8 main + 27 sub types"],
          ["WORLD", "USDA, Washington DC, 1862", "12 orders"],
          ["RAJASTHAN", "Agriculture Department", "14 types"],
          ["RAJASTHAN", "Scientific (USDA)", "5 orders"],
          ["RAJASTHAN", "General, colour and texture", "8 soils"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Read whose list is asked",
        text: "'How many soil types in Rajasthan?' 14 by the Agriculture Department, 5 by the scientific way. The answer changes with the word in the question.",
      },
      {
        type: "callout",
        tone: "fix",
        title: "What USDA really looks at",
        text: "The book says USDA sorts soils by grain size. In fact it uses the LAYERS and properties of the soil. Grain size decides TEXTURE. If the question copies the book, follow its options.",
      },
    ],
  },
  {
    id: "agri",
    title: "Agriculture Department: 14 types",
    blocks: [
      { type: "text", text: "Do not learn 14 names in a row. Learn them by place: desert, river basin, hills and east." },
      { type: "diagram", diagram: "soil-map", caption: "Tap a type to light up every district that has it.", props: { view: "agri" } },
      {
        type: "table",
        title: "Desert side",
        head: ["Type", "Districts"],
        rows: [
          ["SIEROZEM (grey desert)", "SRI GANGANAGAR"],
          ["RIVERINE", "SRI GANGANAGAR, Ghaggar bed"],
          ["GYPSIFEROUS", "BIKANER"],
          ["CALCI BROWN desert", "JAISALMER, BIKANER"],
          ["DESERT", "Jaisalmer, Bikaner, Barmer, Jodhpur, Shekhawati"],
          ["DESERT SAND DUNE", "Jaisalmer, Bikaner, Barmer, Jodhpur"],
        ],
      },
      {
        type: "table",
        title: "River basins",
        head: ["Type", "Basin", "Districts"],
        rows: [
          ["GREY-BROWN ALLUVIAL", "LUNI", "Pali, Jodhpur, Nagaur, Jalore, Sirohi"],
          ["YELLOW-BROWN", "BANAS", "Rajsamand, Bhilwara, Chittorgarh, Udaipur, Ajmer, Tonk, Sawai Madhopur"],
          ["RED LOAMY", "MAHI", "Banswara, Dungarpur, Pratapgarh, south Udaipur, Chittorgarh"],
          ["BLACK (medium deep)", "CHAMBAL", "Kota, Bundi, Baran, Jhalawar"],
        ],
      },
      {
        type: "table",
        title: "Middle, hills and east",
        head: ["Type", "Districts"],
        rows: [
          ["NON-CALCI BROWN", "Nagaur, Ajmer, Sikar, Jhunjhunu, Jaipur, Alwar"],
          ["NEW BROWN", "AJMER, BHILWARA"],
          ["HILLY", "UDAIPUR, KOTA"],
          ["NEW ALLUVIAL", "Alwar, Bharatpur, Karauli, Dholpur, Sawai Madhopur, Tonk, Dausa"],
        ],
      },
      { type: "diagram", diagram: "soil-sort", caption: "Send each type to its place.", props: { set: "types" } },
      {
        type: "mnemonic",
        title: "River names the soil",
        text: "LUNI grey, BANAS yellow, MAHI red, CHAMBAL black",
        expand: ["Luni = grey-brown alluvial", "Banas = yellow-brown", "Mahi = red loamy", "Chambal = black"],
      },
    ],
  },
  {
    id: "usda",
    title: "Scientific way: 5 orders",
    blocks: [
      { type: "diagram", diagram: "soil-map", caption: "Five USDA orders. Tap one, then start the quiz.", props: { view: "usda" } },
      {
        type: "table",
        title: "Where each order lies",
        head: ["Order", "Where", "Climate"],
        rows: [
          ["ARIDISOL", "Jodhpur, Bikaner, Barmer, Jaisalmer; part of Shekhawati", "Arid"],
          ["ENTISOL", "Upper west, west of the Aravalli", "Arid to semi-arid"],
          ["ALFISOL", "EASTERN plains", "Sub-humid to humid"],
          ["INCEPTISOL", "Mewar, Vagad, Pali", "Semi-arid to humid"],
          ["VERTISOL", "HADOTI", "Humid to very humid"],
        ],
      },
      {
        type: "table",
        title: "Names under each order",
        head: ["Order", "Names"],
        rows: [
          ["ENTISOL", "PSAMMENTS, FLUVENTS"],
          ["ARIDISOL", "Calciorthids, Salorthids, Camborthids, Paleorthids"],
          ["ALFISOL", "HAPLUSTALFS"],
          ["INCEPTISOL", "USTOCHREPTS"],
          ["VERTISOL", "Usterts, Aquerts, Chromusterts, Pellusterts"],
        ],
      },
      {
        type: "mnemonic",
        title: "West to south-east",
        text: "A E A I V",
        expand: ["A = Aridisol, far west", "E = Entisol, upper west", "A = Alfisol, east", "I = Inceptisol, south", "V = Vertisol, Hadoti"],
      },
      { type: "callout", tone: "trap", title: "Most found", text: "ENTISOL is first, ARIDISOL second. Desert makes you want to say Aridisol. Do not." },
      { type: "callout", tone: "fix", title: "Spellings in the book", text: "HAPLUSTALFS, CHROMUSTERTS and PELLUSTERTS are the correct spellings." },
    ],
  },
  {
    id: "sandy",
    title: "Sandy and brown-sandy soil",
    blocks: [
      {
        type: "table",
        title: "The two western soils",
        head: ["Point", "SANDY", "BROWN-SANDY"],
        rows: [
          ["Other name", "DESERT soil, THIRSTY soil", "-"],
          ["Made from", "SANDSTONE", "SANDSTONE, in the LUNI basin"],
          ["Rich in", "CALCIUM", "PHOSPHATE"],
          ["Where", "Jaisalmer, Bikaner, Barmer, Jodhpur, Shekhawati", "Pali, Jodhpur, Nagaur, Jalore, Churu, Sikar, Jhunjhunu"],
          ["Crops", "BAJRA, gram, groundnut, pulses", "CUMIN, ISABGOL, moong, moth, castor"],
        ],
      },
      { type: "callout", tone: "key", title: "Why 'thirsty'?", text: "The grains are big, so water runs straight down. The crop needs water again and again." },
      { type: "mnemonic", title: "Rich in what?", text: "SC and BP", expand: ["SC = Sandy, Calcium", "BP = Brown-sandy, Phosphate"] },
    ],
  },
  {
    id: "alluvial-black",
    title: "Alluvial and black soil",
    blocks: [
      {
        type: "table",
        title: "The two farming stars",
        head: ["Point", "ALLUVIAL", "BLACK"],
        rows: [
          ["Other names", "DOMAT, kachhari, deltaic", "REGUR, COTTON soil, SELF-PLOUGHING"],
          ["Made from", "RIVER deposits", "BASALT lava"],
          ["Rich in", "POTASH", "CLAY, iron, aluminium, lime"],
          ["Best at", "MOST FERTILE", "Holds the MOST WATER"],
          ["Where", "Alwar, Bharatpur, Karauli, Dholpur, Tonk, Sawai Madhopur, Jaipur, Dausa", "Kota, Bundi, Baran, Jhalawar"],
          ["Crops", "WHEAT, MUSTARD, rice, barley", "COTTON, SOYBEAN, spices"],
        ],
      },
      {
        type: "table",
        title: "Old and new alluvium",
        head: ["Name", "Age"],
        rows: [
          ["KHADAR", "NEW; floods refresh it"],
          ["BANGAR", "OLD; higher, away from the river"],
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "Why 'self-ploughing'?",
        text: "Clay swells when wet and shrinks when dry. Deep cracks open in summer, and the soil turns itself over.",
      },
      {
        type: "callout",
        tone: "fix",
        title: "Regur is not Chernozem",
        text: "The book gives CHERNOZEM as another name of black soil. Chernozem is a different black soil of cold grasslands such as Ukraine and Russia. India's black soil is REGUR, a VERTISOL.",
      },
    ],
  },
  {
    id: "reds",
    title: "The three red soils",
    blocks: [
      {
        type: "table",
        title: "Red-loamy, red-black, red-yellow",
        head: ["Soil", "Where", "Crops", "Remember"],
        rows: [
          [
            "RED-LOAMY",
            "VAGAD: Banswara, Dungarpur, Pratapgarh; south Udaipur, Salumbar, Chittorgarh",
            "MAIZE, rice, sugarcane",
            "IRON OXIDE; from metamorphic rock",
          ],
          ["RED-BLACK", "Bhilwara, Chittorgarh, Pratapgarh, Jhalawar", "OPIUM, maize, cotton", "Mixed zone of red and black"],
          ["RED-YELLOW", "MEWAR and the BANAS basin: Ajmer, Tonk, Sawai Madhopur", "Mustard, jowar, maize", "Colour from iron too"],
        ],
      },
      { type: "callout", tone: "key", title: "Why red?", text: "The iron in the soil RUSTS, like an old nail. Iron oxide gives the red colour." },
      {
        type: "callout",
        tone: "fix",
        title: "Not true laterite",
        text: "The book writes 'red-loamy (laterite)'. Laterite needs very heavy rain, as in Kerala or Meghalaya. Vagad has RED LOAMY soil.",
      },
      { type: "diagram", diagram: "soil-sort", caption: "Which soil has this name or feature?", props: { set: "names" } },
    ],
  },
  {
    id: "saline",
    title: "Saline soil",
    blocks: [
      {
        type: "text",
        text: "Too much canal water wakes up salt that was sleeping deep below. Dip the corner of a paper towel in water: the water climbs up by itself. Soil does the same. This is CAPILLARY ACTION.",
      },
      { type: "diagram", diagram: "salt-rise", caption: "Press Next and follow the salt from below to the top." },
      {
        type: "table",
        title: "Saline soil card",
        head: ["Point", "Fact"],
        rows: [
          ["Other names", "REH, KALLAR, USAR, KHAR"],
          ["Salt", "NaCl, high"],
          ["Cause", "OVER-IRRIGATION and capillary action"],
          ["IGNP side", "Sri Ganganagar, Hanumangarh, Bikaner"],
          ["Narmada side", "JALORE (Sanchore), BARMER"],
          ["Crops in the book", "Pomegranate, sugarcane"],
          ["Cure", "GYPSUM, then LEACHING (wash the salt down)"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Least and most",
        text: "SALINE is the LEAST productive. ALLUVIAL is the MOST fertile. Options love to swap them.",
      },
    ],
  },
  {
    id: "crops",
    title: "Match soil and crop",
    blocks: [
      { type: "text", text: "Exam questions often hide the soil and give only the crop. Play this until you make no mistake." },
      { type: "diagram", diagram: "soil-sort", caption: "Which soil grows it? These follow the book's list.", props: { set: "crops" } },
      {
        type: "table",
        title: "One crop to pin each soil",
        head: ["Soil", "Pin crop"],
        rows: [
          ["Sandy", "BAJRA"],
          ["Brown-sandy", "CUMIN, ISABGOL"],
          ["Saline", "POMEGRANATE"],
          ["Alluvial", "WHEAT"],
          ["Black", "COTTON, SOYBEAN"],
          ["Red-loamy", "MAIZE"],
          ["Red-black", "OPIUM"],
          ["Red-yellow", "JOWAR"],
        ],
      },
    ],
  },
  {
    id: "erosion",
    title: "Soil erosion: the creeping death",
    blocks: [
      { type: "text", text: "Erosion means LOSING the top soil. It is called the CREEPING DEATH of soil, because it is slow and quiet." },
      { type: "diagram", diagram: "soil-erosion", caption: "Run a few seasons without protection. Then protect the field and run again." },
      {
        type: "table",
        title: "Three kinds",
        head: ["Carrier", "Kind", "Where most"],
        rows: [
          ["WIND", "LAYER (wind) erosion", "WESTERN Rajasthan"],
          ["RAIN", "SHEET erosion", "RAJSAMAND and SIROHI (book)"],
          ["RIVER", "GULLY erosion, makes RAVINES", "CHAMBAL basin"],
        ],
      },
      { type: "callout", tone: "trap", title: "Wind or water?", text: "Main cause in RAJASTHAN is WIND. In INDIA and the WORLD it is WATER." },
      {
        type: "callout",
        tone: "fix",
        title: "Sheet erosion district",
        text: "The book says maximum in RAJSAMAND and also highest in SIROHI. I found no government source for either, so go by the options.",
      },
      {
        type: "points",
        title: "Causes and control",
        items: [
          "CAUSES: cutting forests, overgrazing, too much ploughing, mining.",
          "CONTROL: plant trees, grow pasture, CONTOUR BUNDS, scientific farming.",
          "In the desert: SHELTER BELTS and dune fixing, with help from CAZRI, Jodhpur.",
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "How much land?",
        text: "ISRO's atlas (2011-13) found about 69% of Rajasthan's land degraded, with WIND as the main cause.",
      },
    ],
  },
  {
    id: "ravines",
    title: "Ravines and the problem map",
    blocks: [
      { type: "diagram", diagram: "gully", caption: "From one rain to a ravine, step by step." },
      { type: "diagram", diagram: "soil-map", caption: "Four problems, four areas. Tap, then start the quiz.", props: { view: "problems" } },
      {
        type: "table",
        title: "Problem and place",
        head: ["Problem", "Place"],
        rows: [
          ["WIND erosion", "Jaisalmer, Barmer, Bikaner, Jodhpur, Churu, Nagaur"],
          ["RAVINES (beehad)", "DHOLPUR, KARAULI, SAWAI MADHOPUR, KOTA"],
          ["SEM (waterlogging)", "BADOPAL, Hanumangarh; Sri Ganganagar"],
          ["SALINITY", "Canal areas of the IGNP and the Narmada"],
        ],
      },
    ],
  },
  {
    id: "sick-soils",
    title: "Sem, salt, alkali and tired soil",
    blocks: [
      { type: "diagram", diagram: "water-log", caption: "The canal field again: make the problem, then cure it." },
      { type: "diagram", diagram: "ph-scale", caption: "Move the slider. See when soil becomes alkaline and what cures it." },
      {
        type: "table",
        title: "Problem, cause, cure",
        head: ["Problem", "Cause", "Cure"],
        rows: [
          ["SEM (waterlogging)", "Over-irrigation, canal leakage", "EUCALYPTUS, poplar; drip and sprinkler"],
          ["SALINITY", "Over-irrigation, capillary action", "GYPSUM, LEACHING"],
          ["ALKALINITY", "Too much chemical fertiliser", "GREEN MANURE (guar), gypsum, rock phosphate"],
          ["DEGRADATION", "Chemical fertiliser for years", "ORGANIC manure"],
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "Indo-Dutch programme",
        text: "India and the NETHERLANDS work against WATERLOGGING in the IGNP area, with drains and tree belts.",
      },
      {
        type: "callout",
        tone: "fix",
        title: "pH 7, 8 or 8.5?",
        text: "The book says alkaline means pH above 8. By science, above 7 is alkaline, and a problem ALKALI (sodic) soil is above 8.5. If only 8 is in the options, mark 8.",
      },
    ],
  },
  {
    id: "organic",
    title: "Organic farming and schemes",
    blocks: [
      {
        type: "table",
        title: "Organic firsts",
        head: ["First", "Place"],
        rows: [
          ["STATE of India", "SIKKIM, 2016"],
          ["DISTRICT of Rajasthan", "DUNGARPUR"],
          ["VILLAGE (book)", "GHATI, Salumbar"],
        ],
      },
      {
        type: "table",
        title: "Soil facts",
        head: ["Name", "Fact"],
        rows: [
          ["SOIL HEALTH CARD", "19 February 2015, SURATGARH, Sri Ganganagar; tells nutrients and the right fertiliser dose"],
          ["WORLD SOIL DAY", "5 DECEMBER"],
          ["YEAR OF SOILS", "2015"],
          ["CAZRI", "JODHPUR, 1959; desert soil, dunes, shelter belts"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "A Rajasthan launch",
        text: "The Soil Health Card is a scheme for ALL India, but it was launched from SURATGARH, Rajasthan.",
      },
    ],
  },
  {
    id: "mains",
    title: "Answer writing",
    blocks: [
      {
        type: "callout",
        tone: "key",
        title: "15 words: What is soil salinity?",
        text: "Salt left on the surface when over-irrigation lifts groundwater by capillary action and it evaporates.",
      },
      {
        type: "points",
        title: "5 marks: Black and alluvial soil",
        items: [
          "BLACK: from basalt; Kota, Bundi, Baran, Jhalawar.",
          "Clayey, holds water, cracks when dry; cotton, soybean.",
          "ALLUVIAL: laid by rivers in the eastern plains, Alwar to Tonk.",
          "Most fertile, rich in potash; wheat, mustard.",
          "Add a small map with two shades.",
        ],
      },
      {
        type: "points",
        title: "10 marks: Erosion is the creeping death of soil",
        items: [
          "START: erosion removes the fertile top soil slowly.",
          "WIND: main cause here; Jaisalmer, Barmer, Bikaner, Jodhpur.",
          "SHEET: rain washes thin layers from slopes; Rajsamand, Sirohi.",
          "GULLY: ravines of the Chambal in Dholpur, Karauli, Sawai Madhopur, Kota.",
          "CAUSES: forest cutting, overgrazing, too much ploughing, mining.",
          "EFFECTS: lower yield, silt in dams, desert spreads, people leave.",
          "CONTROL: shelter belts, pasture, contour bunds, gully plugs, watershed work.",
          "END: soil takes centuries to form, so saving soil is saving the farmer.",
        ],
      },
      {
        type: "points",
        title: "5 marks: Canal water and sick soil",
        items: [
          "Over-irrigation lifts the water table: SEM at Badopal.",
          "Capillary action brings salt up: REH.",
          "Areas: IGNP and Narmada command.",
          "Cure: drip, drains, eucalyptus, gypsum, leaching.",
        ],
      },
    ],
  },
];

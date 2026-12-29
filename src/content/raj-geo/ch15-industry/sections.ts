import type { Section } from "@/domain/types";

// Chapter 15 - Industry and population of Rajasthan (F6 Lec 79-82).

export const sections: Section[] = [
  {
    id: "big-picture",
    title: "The whole chapter in two lines",
    blocks: [
      {
        type: "callout",
        tone: "key",
        title: "If you remember nothing else",
        text: "PEOPLE crowd the EAST, where there is water, and are few in the dry WEST. FACTORIES stand near their raw material: CEMENT near limestone, ZINC near Udaipur, CLOTH at Bhilwara.",
      },
      {
        type: "table",
        title: "Rajasthan and India, Census 2011",
        head: ["Point", "Rajasthan", "India"],
        rows: [
          ["PEOPLE", "6.85 crore, 5.66% of India", "121 crore"],
          ["GROWTH 2001-11", "21.3%", "17.7%"],
          ["DENSITY", "200 per sq km", "382"],
          ["SEX RATIO", "928", "943"],
          ["LITERACY", "66.1%", "73.0%"],
          ["URBAN", "24.87%", "31.15%"],
          ["WORKERS", "43.6%", "39.8%"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Only two are above India",
        text: "GROWTH and WORKERS are higher in Rajasthan than in India. Density, sex ratio, literacy and urban share are all lower.",
      },
      {
        type: "callout",
        tone: "update",
        title: "The next census",
        text: "The old count of 2011 is still the one the exam uses. Census 2027 has begun: houses were listed in 2026, people are to be counted in February 2027.",
      },
    ],
  },
  {
    id: "how-many",
    title: "How many people",
    blocks: [
      {
        type: "text",
        text: "Rajasthan has the largest area in India but not the most people, because much of it is desert. The capital district has the most, the driest district has the fewest.",
      },
      { type: "diagram", diagram: "people-map", caption: "Darker means more people. Tap a district.", props: { measure: "people" } },
      {
        type: "table",
        title: "Most and fewest",
        head: ["Place", "District", "People"],
        rows: [
          ["1st", "JAIPUR", "66.3 lakh"],
          ["2nd", "JODHPUR", "36.9 lakh"],
          ["3rd", "ALWAR", "36.7 lakh"],
          ["4th", "NAGAUR", "33.1 lakh"],
          ["Last", "JAISALMER", "6.7 lakh"],
          ["2nd last", "PRATAPGARH", "8.7 lakh"],
        ],
      },
      { type: "mnemonic", title: "Top four", text: "Jai Jodh Al Nag", expand: ["JAIpur", "JODHpur", "ALwar", "NAGaur"] },
      { type: "callout", tone: "key", title: "RAS 2016", text: "The order JAIPUR, JODHPUR, ALWAR, NAGAUR was asked." },
      {
        type: "callout",
        tone: "trap",
        title: "8th or 7th?",
        text: "In the 2011 list Rajasthan was 8TH. After Telangana was cut from Andhra Pradesh in 2014, it moved to 7TH.",
      },
    ],
  },
  {
    id: "growth",
    title: "How fast people grew",
    blocks: [
      { type: "diagram", diagram: "people-map", caption: "Growth from 2001 to 2011.", props: { measure: "growth" } },
      {
        type: "table",
        title: "Fastest and slowest, 2001-11",
        head: ["Fastest", "Slowest"],
        rows: [
          ["BARMER 32.5%", "SRI GANGANAGAR 10.0%"],
          ["JAISALMER 31.8%", "JHUNJHUNU 11.7%"],
          ["JODHPUR 27.7%", "PALI 11.9%"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Few people, fast growth",
        text: "JAISALMER has the FEWEST people but the SECOND FASTEST growth. The two are different questions.",
      },
      { type: "callout", tone: "key", title: "RAS 2023", text: "Lowest growth: SRI GANGANAGAR." },
      {
        type: "points",
        title: "The long story",
        items: [
          "1911-21: people became FEWER, because of disease and hunger",
          "1971-81: the FASTEST ten years, about 33%",
          "Since then growth has slowed down",
        ],
      },
    ],
  },
  {
    id: "density",
    title: "How crowded",
    blocks: [
      { type: "text", text: "Density is people divided by land. Flat land, water and roads pull people in. Sand and heat keep them away." },
      { type: "diagram", diagram: "people-map", caption: "The east is dark, the west is pale.", props: { measure: "density" } },
      {
        type: "table",
        title: "Most and least crowded, per sq km",
        head: ["Most", "Least"],
        rows: [
          ["JAIPUR 595", "JAISALMER 17"],
          ["BHARATPUR 503", "BIKANER 78"],
          ["DAUSA 476", "BARMER 92"],
          ["ALWAR 438", "CHURU 147"],
        ],
      },
      { type: "mnemonic", title: "Most crowded", text: "Jai Bharat Dau Al", expand: ["JAIpur", "BHARATpur", "DAUsa", "ALwar"] },
      { type: "callout", tone: "key", title: "RAS 2013", text: "The order JAIPUR, BHARATPUR, DAUSA, ALWAR was asked." },
      { type: "diagram", diagram: "rank-ladder", caption: "Tap the districts from the most crowded to the least.", props: { measure: "density" } },
    ],
  },
  {
    id: "sex-ratio",
    title: "Women per 1,000 men",
    blocks: [
      { type: "diagram", diagram: "people-map", caption: "The tribal south is dark, the east is pale.", props: { measure: "sex" } },
      {
        type: "table",
        title: "Highest and lowest",
        head: ["Highest", "Lowest"],
        rows: [
          ["DUNGARPUR 994", "DHOLPUR 846"],
          ["RAJSAMAND 990", "JAISALMER 852"],
          ["PALI 987", "KARAULI 861"],
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "No district reaches 1,000",
        text: "In 2011 every district was under 1,000. In VILLAGES only PALI crossed it. In TOWNS none did. RAS 2016 asked this.",
      },
      {
        type: "table",
        title: "Children of 0 to 6 years",
        head: ["Highest", "Lowest", "State"],
        rows: [
          ["BANSWARA 934", "JHUNJHUNU 837", "888"],
          ["PRATAPGARH 933", "SIKAR 848", "India 919"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Two different winners",
        text: "All ages: DUNGARPUR. Children 0-6: BANSWARA. RAS 2013 asked about the children.",
      },
    ],
  },
  {
    id: "literacy",
    title: "Who can read and write",
    blocks: [
      { type: "diagram", diagram: "people-map", caption: "Tap a district to see its rate.", props: { measure: "literacy" } },
      {
        type: "table",
        title: "Highest and lowest",
        head: ["Group", "State", "Highest", "Lowest"],
        rows: [
          ["ALL", "66.1%", "KOTA 76.6%", "JALORE 54.9%"],
          ["MEN", "79.2%", "JHUNJHUNU 86.9%", "BANSWARA, PRATAPGARH 69.5%"],
          ["WOMEN", "52.1%", "KOTA 65.9%", "JALORE 38.5%"],
        ],
      },
      { type: "mnemonic", title: "Top five", text: "King Jai Jhun Sik Al", expand: ["Kota", "JAIpur", "JHUNjhunu", "SIKar", "ALwar"] },
      { type: "callout", tone: "key", title: "RAS 2024", text: "KOTA, JAIPUR, JHUNJHUNU, SIKAR, ALWAR was the answer." },
      { type: "callout", tone: "trap", title: "Jhunjhunu is first only for men", text: "For ALL people and for WOMEN the first is KOTA." },
      { type: "diagram", diagram: "rank-ladder", caption: "Put the districts in order, as RAS asks.", props: { measure: "literacy" } },
    ],
  },
  {
    id: "urban-work",
    title: "Towns and workers",
    blocks: [
      { type: "diagram", diagram: "hundred-people", caption: "Think of 100 people. Compare Rajasthan with India." },
      {
        type: "table",
        title: "Share of people in towns",
        head: ["Most", "Least"],
        rows: [
          ["KOTA 60.3%", "DUNGARPUR 6.4%"],
          ["JAIPUR 52.4%", "BARMER 7.0%"],
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "Asked twice",
        text: "RAS 2018: urban share is INDIA 31.15%, RAJASTHAN 24.87%. RAS 2021: workers are INDIA 39.8%, RAJASTHAN 43.6%.",
      },
      {
        type: "callout",
        tone: "trap",
        title: "Read the order",
        text: "The question says 'India and Rajasthan respectively'. The wrong options are the same numbers turned around.",
      },
    ],
  },
  {
    id: "sc-st",
    title: "Scheduled Castes and Tribes",
    blocks: [
      { type: "diagram", diagram: "people-map", caption: "Tribal share of each district.", props: { measure: "st" } },
      {
        type: "table",
        title: "Highest and lowest share",
        head: ["Group", "State", "Highest", "Lowest"],
        rows: [
          ["TRIBES (ST)", "13.48%", "BANSWARA 76.4%", "NAGAUR 0.3%"],
          ["CASTES (SC)", "17.83%", "SRI GANGANAGAR 36.6%", "DUNGARPUR 3.8%"],
        ],
      },
      { type: "points", title: "Tribal share, in order", items: ["BANSWARA 76.4%", "DUNGARPUR 70.8%", "PRATAPGARH 63.4%", "UDAIPUR 49.7%"] },
      { type: "callout", tone: "trap", title: "Share or number?", text: "Largest SHARE of tribes: BANSWARA. Largest NUMBER: UDAIPUR, 15.3 lakh." },
      {
        type: "callout",
        tone: "key",
        title: "A favourite",
        text: "Lowest two in tribal share: NAGAUR and BIKANER. Asked in RAS 2016 AND RAS 2018. Second highest, DUNGARPUR, in RAS 2021.",
      },
    ],
  },
  {
    id: "tribes-where",
    title: "Where the tribes live",
    blocks: [
      { type: "text", text: "Rajasthan has 12 Scheduled Tribes. Two of them, MEENA and BHIL, make up 9 out of 10 tribal people." },
      { type: "diagram", diagram: "tribe-map", caption: "Tap each tribe, then find it from a clue." },
      {
        type: "table",
        title: "Tribe and main home",
        head: ["Tribe", "Share of tribal people", "Main home"],
        rows: [
          ["MEENA", "47.0%", "Udaipur, Jaipur, Dausa"],
          ["BHIL", "44.4%", "Banswara, Dungarpur, Udaipur"],
          ["GARASIA", "3.4%", "SIROHI (Abu Road), Udaipur, Pali"],
          ["SAHARIYA", "1.2%", "BARAN, 97% of them"],
          ["DAMOR", "1.0%", "DUNGARPUR"],
          ["KATHODI", "0.05%", "UDAIPUR"],
        ],
      },
      { type: "callout", tone: "key", title: "The group most at risk", text: "SAHARIYA is the only PVTG (particularly vulnerable tribal group) of Rajasthan." },
      {
        type: "callout",
        tone: "trap",
        title: "Sansi and Kanjar",
        text: "The exam map of 2013 re-exam showed SANSI near Bharatpur among 'tribes'. In the official list, SANSI and KANJAR are Scheduled CASTES.",
      },
    ],
  },
  {
    id: "tribe-life",
    title: "Life of the tribes",
    blocks: [
      {
        type: "table",
        title: "Words to know",
        head: ["Word", "Meaning", "Tribe"],
        rows: [
          ["TAPARA or KOO", "House", "BHIL"],
          ["FALA", "Small group of houses", "BHIL"],
          ["PAAL", "Big village", "BHIL"],
          ["GAMETI", "Village head", "BHIL"],
          ["GHER", "House", "GARASIA"],
          ["SOHRI", "Grain store", "GARASIA"],
          ["HARI BHAWRI", "Farming together", "GARASIA"],
          ["KHOLARA", "House", "KATHODI"],
          ["CHAURASI", "Council", "MEENA"],
        ],
      },
      {
        type: "points",
        title: "Marriage words",
        items: [
          "DAAPA: money given to the bride's father",
          "NATA: living with a new partner without a full wedding",
          "MOR BANDHIYA: wedding with rounds of the fire",
        ],
      },
      {
        type: "table",
        title: "Fairs and dances",
        head: ["Tribe", "Fair", "Dance"],
        rows: [
          ["BHIL", "BENESHWAR, at the meeting of Mahi, Som and Jakham", "GAVRI, Hathimana"],
          ["GARASIA", "MANKHA RO, Sirohi", "VALAR"],
          ["SAHARIYA", "SITABARI, Baran", "-"],
        ],
      },
      { type: "diagram", diagram: "tribe-sort", caption: "Give each word to its tribe." },
    ],
  },
  {
    id: "industry-economy",
    title: "Industry in the economy",
    blocks: [
      { type: "diagram", diagram: "industry-share", caption: "Guess each share first. Then check." },
      {
        type: "table",
        title: "Industry, 2025-26",
        head: ["Part", "Share of industry"],
        rows: [
          ["MANUFACTURING", "40.5%"],
          ["CONSTRUCTION", "35.0%"],
          ["MINING", "12.4%"],
          ["POWER, GAS, WATER", "12.0%"],
        ],
      },
      {
        type: "points",
        title: "Three numbers",
        items: ["Industry is 26.55% of the state economy", "It grew by 7.02% (fixed prices)", "MINING was the only part that fell"],
      },
      {
        type: "table",
        title: "Exports, 2024-25: 97,172 crore rupees",
        head: ["Rank", "Item"],
        rows: [
          ["1", "ENGINEERING goods"],
          ["2", "GEMS and JEWELLERY"],
          ["3", "TEXTILES"],
          ["4", "HANDICRAFTS"],
        ],
      },
      { type: "mnemonic", title: "Top exports", text: "EGTH", expand: ["E = Engineering", "G = Gems", "T = Textiles", "H = Handicrafts"] },
    ],
  },
  {
    id: "why-there",
    title: "Why a factory stands there",
    blocks: [
      {
        type: "text",
        text: "Raw material that loses weight is costly to carry. So the factory goes to the raw material. A thing that gains weight, such as a cold drink, is made near the buyers.",
      },
      { type: "diagram", diagram: "weight-lab", caption: "Move the factory. Watch the transport cost." },
      {
        type: "table",
        title: "Three groups",
        head: ["Group", "Uses", "Examples"],
        rows: [
          ["MINERAL based", "Stone and ore", "Cement, zinc, marble"],
          ["FARM based", "Crops and animals", "Cotton cloth, sugar, oil, wool"],
          ["FREE to move", "Skill and power", "Electronics"],
        ],
      },
      { type: "callout", tone: "key", title: "RAS 2018", text: "ZINC, CEMENT and MARBLE are mineral based. ELECTRONICS is not." },
      { type: "diagram", diagram: "factory-sort", caption: "Mineral, farm or free to move?", props: { set: "base" } },
    ],
  },
  {
    id: "textile",
    title: "Cloth",
    blocks: [
      { type: "diagram", diagram: "factory-map", caption: "Cloth and sugar towns. Tap, then quiz.", props: { view: "textile" } },
      {
        type: "table",
        title: "Towns",
        head: ["Town", "Known for"],
        rows: [
          ["BEAWAR", "FIRST cotton mill: KRISHNA MILL, 1889"],
          ["BHILWARA", "'Manchester of Rajasthan', suiting cloth"],
          ["PALI", "Umaid Mill; dyeing and printing"],
          ["BALOTRA", "Dyeing and printing"],
          ["JAIPUR", "Ready clothes for export"],
          ["BIKANER", "WOOL"],
        ],
      },
      { type: "callout", tone: "trap", title: "First or biggest?", text: "FIRST mill: BEAWAR. Biggest textile city: BHILWARA." },
    ],
  },
  {
    id: "sugar",
    title: "Sugar",
    blocks: [
      {
        type: "table",
        title: "Three sugar towns",
        head: ["Town", "District", "Remember"],
        rows: [
          ["BHOPALSAGAR", "Chittorgarh", "FIRST sugar mill, 1932"],
          ["SRI GANGANAGAR", "Sri Ganganagar", "First to use BEET; state owned"],
          ["KESHORAIPATAN", "Bundi", "COOPERATIVE mill, shut for years"],
        ],
      },
      { type: "callout", tone: "key", title: "RAS 2023", text: "First sugar industry based on BEETROOT: SRI GANGANAGAR. BHOPALSAGAR was the trap option." },
      {
        type: "mnemonic",
        title: "Three sugars",
        text: "B-G-K = 1-2-3",
        expand: ["Bhopalsagar: first", "Ganganagar: government, beet", "Keshoraipatan: cooperative"],
      },
    ],
  },
  {
    id: "cement",
    title: "Cement",
    blocks: [
      { type: "text", text: "About one and a half tonnes of limestone give one tonne of cement. So cement plants sit on limestone." },
      { type: "diagram", diagram: "factory-map", caption: "Cement towns.", props: { view: "cement" } },
      {
        type: "table",
        title: "Towns",
        head: ["Town", "Remember"],
        rows: [
          ["LAKHERI, Bundi", "FIRST cement plant, 1916-17"],
          ["CHITTORGARH, NIMBAHERA", "Biggest cement area"],
          ["GOTAN, Nagaur", "WHITE cement"],
          ["KHARIA KHANGAR, Jodhpur", "WHITE cement"],
          ["BEAWAR", "Large plants"],
        ],
      },
      { type: "callout", tone: "trap", title: "White cement", text: "It needs very pure limestone. NAGAUR (Gotan) was matched with white cement in RAS 2021." },
      {
        type: "callout",
        tone: "fix",
        title: "The year of Lakheri",
        text: "Books give 1913 to 1917. The company began in 1913 and cement came about 1916-17. Remember the PLACE.",
      },
    ],
  },
  {
    id: "metal-chemical",
    title: "Metal, salt and chemicals",
    blocks: [
      { type: "diagram", diagram: "factory-map", caption: "Metal, chemical, glass and oil towns.", props: { view: "metal" } },
      {
        type: "table",
        title: "Town and industry",
        head: ["Town", "Industry"],
        rows: [
          ["DEBARI, Udaipur", "ZINC"],
          ["CHANDERIYA, Chittorgarh", "LEAD and ZINC"],
          ["KHETRI, Jhunjhunu", "COPPER"],
          ["KOTA, GADEPAN", "FERTILISER, CHEMICALS"],
          ["SAMBHAR", "SALT"],
          ["DIDWANA", "SODIUM SULPHATE"],
          ["DHOLPUR", "GLASS"],
          ["PACHPADRA, Balotra", "OIL REFINERY"],
        ],
      },
      { type: "callout", tone: "key", title: "RAS 2021 match", text: "UDAIPUR lead and zinc, NAGAUR white cement, BHILWARA textile, KOTA chemical." },
      {
        type: "callout",
        tone: "update",
        title: "The refinery has started",
        text: "PACHPADRA started in mid 2026. It can refine 9 million tonnes a year. HPCL owns 74%, the state 26%.",
      },
      { type: "diagram", diagram: "factory-sort", caption: "Which industry is it?", props: { set: "town" } },
    ],
  },
  {
    id: "bodies",
    title: "Who helps industry",
    blocks: [
      {
        type: "table",
        title: "Four bodies",
        head: ["Body", "Year", "Work"],
        rows: [
          ["RFC", "1955", "LOANS to small and medium units"],
          ["RAJSICO", "1961", "SMALL industry and handicrafts, dry ports"],
          ["RIICO", "1980 (began 1969)", "LAND: industrial areas"],
          ["RUDA", "1995", "VILLAGE work outside farms: leather, wool, stone"],
        ],
      },
      {
        type: "mnemonic",
        title: "One word each",
        text: "Finance, Small, Land, Village",
        expand: ["RFC = Finance", "RAJSICO = Small", "RIICO = Land", "RUDA = RUral"],
      },
      {
        type: "table",
        title: "New policies",
        head: ["Policy", "Remember"],
        rows: [
          ["RIPS 2024", "8 October 2024; 75% of state tax given back for 7 years"],
          ["MSME POLICY 2024", "Small units, till March 2029"],
          ["ODOP POLICY 2024", "One district, one product"],
          ["EXPORT POLICY 2024", "Help for exporters"],
        ],
      },
      { type: "diagram", diagram: "industry-timeline", caption: "Put the story of industry in order." },
      { type: "diagram", diagram: "factory-sort", caption: "Which body does this work?", props: { set: "body" } },
    ],
  },
  {
    id: "parks",
    title: "Zones and parks",
    blocks: [
      { type: "diagram", diagram: "factory-map", caption: "Zones and parks. Tap, then quiz.", props: { view: "parks" } },
      {
        type: "table",
        title: "Place and zone",
        head: ["Place", "Zone"],
        rows: [
          ["NEEMRANA", "JAPANESE zone, first of its kind in India"],
          ["GHILOTH", "KOREAN zone; glass and ceramic"],
          ["SITAPURA, Jaipur", "GEMS export zone (SEZ)"],
          ["MAHINDRA WORLD CITY, Jaipur", "IT and more (SEZ)"],
          ["BORANADA, Jodhpur", "HANDICRAFT and agro food park"],
          ["ROHAT, Pali", "New industrial city near Jodhpur"],
        ],
      },
      { type: "mnemonic", title: "Four agro food parks", text: "K-J-A-G", expand: ["Kota", "Jodhpur (Boranada)", "Alwar", "Ganganagar"] },
      {
        type: "callout",
        tone: "key",
        title: "Delhi-Mumbai corridor",
        text: "Two new cities come up on it: KHUSHKHERA-BHIWADI-NEEMRANA in the north-east and JODHPUR-PALI-MARWAR in the west.",
      },
    ],
  },
  {
    id: "crafts",
    title: "Crafts and GI tags",
    blocks: [
      { type: "text", text: "A GI tag says a product belongs to one place. Others cannot use the name." },
      { type: "diagram", diagram: "factory-map", caption: "Craft towns. Tap, then quiz.", props: { view: "crafts" } },
      {
        type: "table",
        title: "Craft and town",
        head: ["Craft", "Town"],
        rows: [
          ["BLUE POTTERY", "JAIPUR"],
          ["KOTA DORIA, light sari", "KOTA"],
          ["THEWA, gold on glass", "PRATAPGARH"],
          ["USTA, gold work on camel skin", "BIKANER"],
          ["CLAY tiles of gods", "MOLELA, Rajsamand"],
          ["PICHWAI, cloth painting", "NATHDWARA"],
          ["KOFTGARI, gold wire on steel", "UDAIPUR"],
          ["MOJARI, leather shoes", "JODHPUR"],
        ],
      },
      { type: "callout", tone: "update", title: "New GI tags in 2026", text: "NAGAURI ASHWAGANDHA in January, the state's 22nd. JODHPURI MOJARI in July." },
      { type: "callout", tone: "trap", title: "Thewa or Usta?", text: "THEWA is gold on GLASS, Pratapgarh. USTA is gold on CAMEL SKIN, Bikaner." },
      { type: "diagram", diagram: "factory-sort", caption: "Which town makes it?", props: { set: "craft" } },
    ],
  },
  {
    id: "revision",
    title: "Two-minute revision",
    blocks: [
      {
        type: "points",
        title: "State numbers",
        items: ["6.85 crore people, density 200, sex ratio 928, literacy 66.1%", "Urban 24.87%, workers 43.6%, ST 13.48%, SC 17.83%"],
      },
      {
        type: "points",
        title: "First and last",
        items: [
          "People: Jaipur, Jaisalmer. Growth: Barmer, Sri Ganganagar",
          "Density: Jaipur, Jaisalmer. Sex ratio: Dungarpur, Dholpur",
          "Literacy: Kota, Jalore. Tribes: Banswara, Nagaur",
        ],
      },
      {
        type: "points",
        title: "First factories",
        items: ["Cotton: Beawar. Sugar: Bhopalsagar. Cement: Lakheri", "Beet sugar: Sri Ganganagar. White cement: Gotan"],
      },
      {
        type: "points",
        title: "Traps",
        items: ["Children 0-6: Banswara, not Dungarpur", "Most tribal people: Udaipur. Highest share: Banswara", "First mill Beawar, biggest city Bhilwara"],
      },
      { type: "diagram", diagram: "rank-ladder", caption: "Last check: any measure, any districts.", props: { measure: "mix" } },
    ],
  },
];

import type { Section } from "@/domain/types";

// Chapter 16 - Energy Resources of Rajasthan (F6 Lec 84-85).

export const sections: Section[] = [
  {
    id: "big-picture",
    title: "The whole chapter in two lines",
    blocks: [
      {
        type: "callout",
        tone: "key",
        title: "If you remember nothing else",
        text: "OLD power stands near coal, lignite and rivers: Suratgarh, Kota, Barmer, Chambal, Mahi. NEW power stands in the empty, sunny, windy WEST: Bhadla, Jaisalmer, Bikaner.",
      },
      {
        type: "table",
        title: "Rajasthan's place in India",
        head: ["Power", "Place"],
        rows: [
          ["SOLAR", "1st"],
          ["ALL renewable", "2nd, after GUJARAT"],
          ["WIND plants", "5th"],
          ["WIND potential", "1st"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Wind has two answers",
        text: "WIND POTENTIAL: 1st. WIND PLANTS standing today: only 5th. Read the word in the question.",
      },
      { type: "points", title: "Two easy units", items: ["1 GW = 1,000 MW", "1 unit of electricity = 1 kWh = a 1,000 watt heater for one hour"] },
    ],
  },
  {
    id: "kinds",
    title: "Kinds of energy",
    blocks: [
      { type: "text", text: "Ask two questions about any energy. Will it finish one day? Is the method old or new?" },
      {
        type: "table",
        title: "Two questions",
        head: ["Group", "Members"],
        rows: [
          ["RENEWABLE (never ends)", "Sun, wind, WATER, biogas, biomass, tide"],
          ["NON-RENEWABLE (ends)", "Coal, gas, petroleum, URANIUM"],
          ["CONVENTIONAL (old way)", "Coal, gas, petroleum, WATER"],
          ["NON-CONVENTIONAL (new way)", "Sun, wind, biogas, biomass, tide, NUCLEAR"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Two that break the pattern",
        text: "WATER is an old method but renewable. NUCLEAR is a new method but it will finish.",
      },
      { type: "diagram", diagram: "energy-sort", caption: "Answer both questions for each energy.", props: { set: "kind" } },
      {
        type: "points",
        title: "How a power station works",
        items: [
          "Coal, gas or uranium makes HEAT",
          "Heat turns water into STEAM",
          "Steam turns a TURBINE, and the generator makes power",
          "Water and wind turn the turbine directly, with no smoke",
          "A SOLAR PANEL has no turbine at all",
        ],
      },
      {
        type: "table",
        title: "Big names",
        head: ["Name", "Meaning"],
        rows: [
          ["SUPER THERMAL", "Station of 1,000 MW or more"],
          ["SUPER CRITICAL", "Very high pressure steam, so less coal"],
          ["ULTRA MEGA", "4,000 MW or more; none in Rajasthan"],
        ],
      },
    ],
  },
  {
    id: "today",
    title: "How much power today",
    blocks: [
      { type: "text", text: "At the end of December 2025 the state had 31,556 MW in its own list. Wind and solar together made 45.36% of it." },
      { type: "diagram", diagram: "big-or-small", caption: "Read the bars, then play: which is bigger?", props: { set: "power" } },
      { type: "callout", tone: "key", title: "Still the biggest", text: "All THERMAL together, about 13,770 MW. Solar is second." },
      {
        type: "callout",
        tone: "trap",
        title: "Two solar numbers, both right",
        text: "9,898 MW is in the state's OWN supply list. 45,628 MW is ALL solar standing on its land (October 2026). Most desert power is SOLD to other states.",
      },
    ],
  },
  {
    id: "thermal",
    title: "Coal and lignite stations",
    blocks: [
      { type: "diagram", diagram: "energy-map", caption: "Coal, lignite, gas and nuclear. Tap, then quiz.", props: { view: "heat" } },
      {
        type: "table",
        title: "Coal stations",
        head: ["Station", "District", "MW"],
        rows: [
          ["SURATGARH", "Sri Ganganagar", "2,820"],
          ["CHHABRA", "Baran", "2,320"],
          ["KAWAI", "Baran", "1,320"],
          ["KOTA", "Kota", "1,240"],
          ["KALISINDH", "JHALAWAR", "1,200"],
        ],
      },
      {
        type: "table",
        title: "Lignite stations",
        head: ["Station", "District", "Remember"],
        rows: [
          ["KAPURDI-JALIPA", "Barmer", "1,080 MW, PRIVATE (JSW)"],
          ["GIRAL", "Barmer", "250 MW, GERMAN help"],
          ["BARSINGSAR", "BIKANER", "250 MW, centre (Neyveli)"],
        ],
      },
      {
        type: "mnemonic",
        title: "Size order",
        text: "SU-CH-KA-KO-KA",
        expand: ["Suratgarh 2,820", "Chhabra 2,320", "Kawai 1,320", "Kota 1,240", "Kalisindh 1,200"],
      },
      { type: "diagram", diagram: "geo-order", caption: "Stations by size, dams by place, states by wind.", props: { set: "thermal" } },
      {
        type: "points",
        title: "First and largest",
        items: [
          "FIRST thermal station: KOTA, 1983",
          "LARGEST and first super thermal: SURATGARH",
          "KAWAI is ADANI's, 2013",
          "LIGNITE stations: only BARMER and BIKANER",
        ],
      },
      { type: "callout", tone: "trap", title: "Kalisindh is not in Kota", text: "KALISINDH station is in JHALAWAR. Asked in RAS 2023." },
      {
        type: "callout",
        tone: "fix",
        title: "One station, two names",
        text: "Some books show BHADRESH and KAPURDI-JALIPA as two stations of 1,080 MW. They are ONE station.",
      },
    ],
  },
  {
    id: "gas",
    title: "Gas stations",
    blocks: [
      {
        type: "table",
        title: "Three stations",
        head: ["Station", "District", "Remember"],
        rows: [
          ["ANTA", "Baran", "FIRST in Rajasthan, NTPC, 1989, 419 MW"],
          ["RAMGARH", "Jaisalmer", "First of the STATE, 273.5 MW"],
          ["DHOLPUR", "Dholpur", "330 MW, 2007"],
        ],
      },
      {
        type: "mnemonic",
        title: "HBJ pipeline",
        text: "It brings the gas",
        expand: ["H = HAZIRA, Gujarat", "B = BIJAIPUR, Madhya Pradesh", "J = JAGDISHPUR, Uttar Pradesh"],
      },
      { type: "callout", tone: "key", title: "Baran has three", text: "CHHABRA and KAWAI use coal. ANTA uses GAS." },
      { type: "diagram", diagram: "energy-sort", caption: "Which fuel does each station use?", props: { set: "fuel" } },
    ],
  },
  {
    id: "nuclear",
    title: "Nuclear power",
    blocks: [
      {
        type: "text",
        text: "RAWATBHATA stands on the Rana Pratap Sagar lake in CHITTORGARH. It is SECOND in India, after Tarapur. CANADA helped to build it.",
      },
      {
        type: "table",
        title: "Units",
        head: ["Unit", "MW", "Started"],
        rows: [
          ["1", "100", "1973; SHUT now"],
          ["2", "200", "1981"],
          ["3 and 4", "220 each", "2000"],
          ["5 and 6", "220 each", "2010"],
          ["7", "700", "15 APRIL 2025"],
          ["8", "700", "Still in testing"],
        ],
      },
      {
        type: "callout",
        tone: "update",
        title: "Unit 8",
        text: "Its first chain reaction was on 30 NOVEMBER 2026. It was not yet giving power at the end of December 2026.",
      },
      {
        type: "table",
        title: "Second site: MAHI BANSWARA",
        head: ["Point", "Fact"],
        rows: [
          ["SIZE", "4 x 700 = 2,800 MW"],
          ["FOUNDATION STONE", "25 SEPTEMBER 2025"],
          ["BUILT BY", "ASHVINI = NPCIL + NTPC"],
        ],
      },
      { type: "diagram", diagram: "energy-pairs", caption: "Match the station with its district, then with its helper.", props: { set: "place" } },
    ],
  },
  {
    id: "water",
    title: "Water power",
    blocks: [
      { type: "diagram", diagram: "energy-map", caption: "Dams with power, one without, and a water battery.", props: { view: "water" } },
      {
        type: "table",
        title: "Chambal, south to north",
        head: ["Dam", "Power"],
        rows: [
          ["GANDHI SAGAR (MP)", "115 MW"],
          ["RANA PRATAP SAGAR", "172 MW"],
          ["JAWAHAR SAGAR", "99 MW"],
          ["KOTA BARRAGE", "NO power"],
        ],
      },
      { type: "diagram", diagram: "geo-order", caption: "The four Chambal dams, south to north.", props: { set: "chambal" } },
      {
        type: "table",
        title: "Our share",
        head: ["Project", "River", "Rajasthan gets"],
        rows: [
          ["CHAMBAL", "Chambal", "193 of 386 MW, half"],
          ["MAHI BAJAJ SAGAR", "Mahi", "ALL 140 MW, for the tribal area"],
          ["BHAKRA NANGAL", "Satluj", "15.2%"],
          ["BEAS, PONG", "Beas", "59%"],
          ["BEAS, PANDOH", "Beas", "20%"],
        ],
      },
      { type: "diagram", diagram: "energy-pairs", caption: "Match the project outside Rajasthan with its river.", props: { set: "river" } },
    ],
  },
  {
    id: "battery",
    title: "Pumped storage: a water battery",
    blocks: [
      { type: "text", text: "Solar power is most at noon, but homes need power in the evening. Two lakes solve this." },
      { type: "diagram", diagram: "power-day", caption: "Move from morning to night. Then take the lakes away and see what changes." },
      {
        type: "table",
        title: "Two projects",
        head: ["Project", "District", "Size"],
        rows: [
          ["SHAHPUR", "BARAN", "1,800 MW, being built"],
          ["SUKHPURA", "CHITTORGARH", "2,560 MW, planned"],
        ],
      },
    ],
  },
  {
    id: "solar",
    title: "Solar power",
    blocks: [
      { type: "diagram", diagram: "energy-map", caption: "Solar parks. Tap, then quiz.", props: { view: "solar" } },
      {
        type: "table",
        title: "Solar parks",
        head: ["Park", "Place", "MW"],
        rows: [
          ["PUGAL", "Bikaner", "2,450, being built with a battery"],
          ["BHADLA", "PHALODI", "2,245, largest RUNNING"],
          ["FATEHGARH", "Jaisalmer", "1,500"],
          ["NOKH", "Jaisalmer", "925"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Bhadla: Jodhpur or Phalodi?",
        text: "It was in JODHPUR. PHALODI became a district in 2023. Choose Phalodi if it is in the options.",
      },
      {
        type: "points",
        title: "Why Rajasthan is best",
        items: [
          "SUN: 325 clear days, 6-7 units per square metre a day",
          "LAND: wide, flat, cheap waste land",
          "BUYERS: Delhi, Punjab and Haryana are near",
          "RAW MATERIAL: silica sand for glass and panels",
        ],
      },
      { type: "points", title: "Problems", items: ["Dust on panels and little water to wash them", "No sun at night", "Wires hurt the GREAT INDIAN BUSTARD"] },
      {
        type: "callout",
        tone: "update",
        title: "Potential: old and new",
        text: "142 GW is the old number, still in many books. 828.78 GW is the new study of 2025. Both keep Rajasthan 1st.",
      },
      {
        type: "points",
        title: "More names",
        items: [
          "First PRIVATE solar project: KHINVSAR, Nagaur",
          "AMBANI plant: DHURSAR, Jaisalmer",
          "Solar cities: JAIPUR, JODHPUR, AJMER",
          "Solar zone SEEZ: JODHPUR, BARMER, JAISALMER",
        ],
      },
      { type: "diagram", diagram: "big-or-small", caption: "Which park is bigger?", props: { set: "parks" } },
    ],
  },
  {
    id: "wind",
    title: "Wind power",
    blocks: [
      {
        type: "table",
        title: "First three",
        head: ["Place", "District", "Year"],
        rows: [
          ["1 AMAR SAGAR", "JAISALMER", "14 August 1999"],
          ["2 DEVGARH", "PRATAPGARH", "2000"],
          ["3 PHALODI", "Phalodi", "2001"],
        ],
      },
      { type: "diagram", diagram: "energy-map", caption: "Wind farms. Tap, then quiz.", props: { view: "wind" } },
      {
        type: "points",
        title: "Remember",
        items: [
          "LARGEST and first private park: BADA BAGH, Jaisalmer",
          "On a hill outside the desert: HARSH, Sikar",
          "First of the RAILWAY: KODIYASAR, Jaisalmer",
          "Most money put in by SUZLON",
        ],
      },
      { type: "callout", tone: "key", title: "Not sure of the wind place?", text: "Answer JAISALMER. Wind is strongest from May to August." },
      {
        type: "callout",
        tone: "trap",
        title: "Potential 1st, plants 5th",
        text: "GUJARAT, TAMIL NADU, KARNATAKA and MAHARASHTRA have more wind plants. Our potential of 284 GW is the highest.",
      },
      { type: "diagram", diagram: "geo-order", caption: "States with most wind plants.", props: { set: "windstates" } },
    ],
  },
  {
    id: "bio",
    title: "Biomass, biogas and biodiesel",
    blocks: [
      { type: "text", text: "Biomass power burns farm waste. Biogas comes from dung. Biodiesel comes from oily seeds." },
      {
        type: "table",
        title: "Three small sources",
        head: ["Source", "Made from", "Best place"],
        rows: [
          ["BIOMASS", "MUSTARD HUSK, VILAYATI BABOOL", "SRI GANGANAGAR"],
          ["BIOGAS", "Cow dung; mainly METHANE, 65%", "UDAIPUR"],
          ["BIODIESEL", "RATANJOT, karanj", "KALADWAS, Udaipur"],
        ],
      },
      { type: "diagram", diagram: "energy-map", caption: "Biomass plants. Tap, then quiz.", props: { view: "bio" } },
      {
        type: "points",
        title: "Biomass facts",
        items: ["FIRST plant: PADAMPUR, Sri Ganganagar, 2003", "Now 20 plants, 207.5 MW (December 2025)", "Policy: 29 SEPTEMBER 2023"],
      },
      { type: "diagram", diagram: "energy-pairs", caption: "Who was first?", props: { set: "first" } },
    ],
  },
  {
    id: "companies",
    title: "Power companies",
    blocks: [
      { type: "text", text: "On 19 JULY 2000 the old Electricity Board was cut into FIVE companies." },
      {
        type: "table",
        title: "The five",
        head: ["Company", "Work"],
        rows: [
          ["UTPADAN", "MAKES power"],
          ["PRASARAN", "CARRIES power on big wires"],
          ["VITARAN, three", "SELL power: JAIPUR, AJMER, JODHPUR"],
        ],
      },
      {
        type: "table",
        title: "New energy companies",
        head: ["Company", "Date", "Remember"],
        rows: [
          ["RREC", "9 AUGUST 2002", "REDA + RSPCL; sun, wind, saving"],
          ["RSDCL", "2011", "Solar parks; child of RREC"],
        ],
      },
      { type: "diagram", diagram: "energy-sort", caption: "Who does this work?", props: { set: "company" } },
      { type: "diagram", diagram: "energy-timeline", caption: "The story of energy, oldest first.", props: { set: "story" } },
    ],
  },
  {
    id: "schemes",
    title: "Schemes",
    blocks: [
      {
        type: "table",
        title: "Dates and purpose",
        head: ["Scheme", "Date", "Purpose"],
        rows: [
          ["UDAY", "5 Nov 2015", "Saves loss-making DISCOMS"],
          ["SAUBHAGYA", "25 Sept 2017", "Connection to every HOME"],
          ["PM-KUSUM", "8 March 2019", "Solar for FARMERS"],
          ["PM SURYA GHAR", "13 Feb 2024", "Solar on 1 crore ROOFS, up to 300 units free"],
          ["NISHULK BIJLI (state)", "June 2023", "100 units free at home, 2,000 for a farm"],
          ["150 UNITS FREE (state)", "13 Oct 2025", "Roof solar for the same homes"],
        ],
      },
      {
        type: "table",
        title: "PM-KUSUM",
        head: ["Part", "What"],
        rows: [
          ["A", "Small solar PLANT, 0.5 to 2 MW, on waste farm land"],
          ["B", "OFF-GRID solar pump"],
          ["C", "Solar for a pump on the GRID"],
        ],
      },
      {
        type: "mnemonic",
        title: "A, B, C",
        text: "Acre, Bore, Connected",
        expand: ["A = Acre: a plant on land", "B = Bore pump with no wire", "C = Connected pump"],
      },
      { type: "diagram", diagram: "energy-sort", caption: "Part A, B or C?", props: { set: "kusum" } },
      {
        type: "table",
        title: "Surya Ghar help",
        head: ["Roof plant", "From the centre"],
        rows: [
          ["1 kW", "Rs 30,000"],
          ["2 kW", "Rs 60,000"],
          ["3 kW or more", "Rs 78,000, the most"],
        ],
      },
    ],
  },
  {
    id: "policy",
    title: "Policies and targets",
    blocks: [
      {
        type: "table",
        title: "Policies",
        head: ["Year", "Policy"],
        rows: [
          ["2011", "First SOLAR policy"],
          ["2014", "Second solar policy"],
          ["18 DEC 2019", "Third solar policy (RAS 2021)"],
          ["29 SEPT 2023", "Biomass policy and GREEN HYDROGEN policy"],
          ["2024", "INTEGRATED CLEAN ENERGY policy"],
        ],
      },
      {
        type: "table",
        title: "Clean energy policy 2024",
        head: ["Part", "Target for 2029-30"],
        rows: [
          ["SOLAR", "90 GW"],
          ["WIND and hybrid", "25 GW"],
          ["WATER and storage", "10 GW"],
          ["TOTAL", "125 GW"],
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "90 or 125?",
        text: "90 GW was the whole target of the 2023 policy. In the 2024 policy 90 GW is only the SOLAR part. The total is 125 GW.",
      },
      {
        type: "points",
        title: "Around it",
        items: [
          "India's target: 500 GW by 2030",
          "GREEN HYDROGEN: made from water with clean power. State target 2,000 KTPA",
          "RENEWABLE ENERGY DAY: 20 August",
          "ENERGY CONSERVATION DAY: 14 December",
        ],
      },
      { type: "diagram", diagram: "energy-timeline", caption: "Policies and schemes, oldest first.", props: { set: "policy" } },
    ],
  },
  {
    id: "corridor",
    title: "Green corridor and refinery",
    blocks: [
      { type: "text", text: "Power made in the empty west must travel to cities. The GREEN ENERGY CORRIDOR is a set of high-power lines for this." },
      { type: "callout", tone: "key", title: "RAS 2021", text: "The corridor passes through AJMER, CHITTORGARH and BIKANER." },
      {
        type: "table",
        title: "Pachpadra refinery, Balotra",
        head: ["Point", "Fact"],
        rows: [
          ["PARTNERS", "HPCL 74% + RAJASTHAN 26%"],
          ["SIZE", "9 million tonnes a year"],
          ["WORK BEGAN", "16 January 2018"],
          ["OPENED", "4 JULY 2026"],
          ["SPECIAL", "Refinery and petrochemical plant together"],
        ],
      },
      { type: "diagram", diagram: "energy-pairs", caption: "Match the project with its company or country.", props: { set: "who" } },
    ],
  },
  {
    id: "answers",
    title: "Mains answers",
    blocks: [
      {
        type: "points",
        title: "Solar potential (5 marks)",
        items: [
          "SUN: 325 clear days, 6-7 units per square metre",
          "LAND: wide waste land, few people",
          "PROOF: 1st in India, Bhadla 2,245 MW",
          "HELP: solar parks, KUSUM, Surya Ghar, green corridor",
          "LIMITS: night, dust, water, power lines",
        ],
      },
      {
        type: "points",
        title: "Clean energy policy 2024 (5 marks)",
        items: [
          "AIM: 125 GW by 2029-30 = 90 + 25 + 10",
          "JOINS the solar, wind, biomass and hydrogen policies",
          "TOOLS: batteries, pumped storage, roof solar, waste to energy",
          "GAIN: jobs, factories, clean air",
        ],
      },
      {
        type: "points",
        title: "Biomass (5 marks)",
        items: [
          "FUEL: mustard husk and vilayati babool",
          "FIRST: Padampur. OTHERS: Sangaria, Khatoli, Rangpur, Chanderiya",
          "NOW: 20 plants, 207.5 MW",
          "GAIN: farm waste becomes money",
        ],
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
          "Suratgarh 2,820; Chhabra 2,320; Kawai 1,320; Kota 1,240; Kalisindh 1,200",
          "Chambal 386, our half 193. Mahi 140, all ours",
          "Bhadla 2,245; Pugal 2,450",
          "Policy: 90 + 25 + 10 = 125 GW",
        ],
      },
      { type: "points", title: "Firsts", items: ["Thermal KOTA. Gas ANTA. Wind AMAR SAGAR. Biomass PADAMPUR"] },
      {
        type: "points",
        title: "Traps",
        items: ["Kalisindh = JHALAWAR", "Kota Barrage makes no power", "Wind: potential 1st, plants 5th", "Water is renewable but conventional"],
      },
      { type: "diagram", diagram: "big-or-small", caption: "Last check: which station is bigger?", props: { set: "stations" } },
    ],
  },
];

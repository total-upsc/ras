import type { Section } from "@/domain/types";

// Chapter 1 - Origin of Rajasthan (F6 Lec 2 + book p1-2).
// Written from his notes; corrections of the notes are kept as "fix" callouts.

export const sections: Section[] = [
  {
    id: "big-picture",
    title: "The whole chapter in one picture",
    blocks: [
      {
        type: "callout",
        tone: "key",
        title: "Remember only this, and the rest follows",
        text: "Rajasthan is made of pieces of TWO ancient lands. G = Gondwanaland (old, hard rock) gave the Aravalli and the Hadoti plateau. T = the bed of the Tethys Sea (young, soft sediment) gave the Thar desert and the Eastern plain. Angaraland played NO part.",
      },
      {
        type: "diagram",
        diagram: "gt-map",
        caption: "Tap any district. Switch to Quiz and the map asks you instead.",
      },
      {
        type: "mnemonic",
        title: "GT  →  AH + TE",
        text: "G gives AH: Aravalli + Hadoti.  T gives TE: Thar + Eastern plain.",
        expand: [
          "G (Gondwana) = A + H = Aravalli, Hadoti  → part of India's Peninsular plateau",
          "T (Tethys) = T + E = Thar, Eastern plain  → part of India's Northern Great Plain",
          "Angaraland = 0 role. If an option gives Angaraland any role in Rajasthan, cut it.",
        ],
      },
    ],
  },
  {
    id: "earth",
    title: "Earth today: land, oceans, continents",
    blocks: [
      { type: "diagram", diagram: "earth-share" },
      {
        type: "points",
        items: [
          "Land ≈ 29%, water ≈ 71% of the Earth's surface.",
          "7 continents: Asia, Africa, North America, South America, Antarctica, Europe, Australia.",
          "Pacific = largest and deepest ocean: about 1/3 of the Earth's surface and about 46% of all ocean area. It is the main surviving part of the old super-ocean Panthalassa.",
        ],
      },
      {
        type: "callout",
        tone: "fix",
        title: "Fixes from your notes",
        text: "Your notes listed 6 continents (Antarctica was missing) and wrote the Pacific as 96% - it is about 46% of the ocean area.",
      },
    ],
  },
  {
    id: "pangaea",
    title: "Pangaea and how it split",
    blocks: [
      {
        type: "text",
        text: "Alfred Wegener (Continental Drift theory, 1912): all continents were once joined into ONE super-continent, PANGAEA, surrounded by ONE super-ocean, PANTHALASSA. Pangaea broke into a northern land and a southern land with a long sea between them.",
      },
      { type: "diagram", diagram: "drift", caption: "Drag the time slider. Tap a landmass to see what it became." },
      {
        type: "table",
        title: "Who became what",
        head: ["Angaraland / Laurasia (north)", "Gondwanaland (south)"],
        rows: [
          ["North America", "South America"],
          ["Europe", "Africa"],
          ["North Asia", "South Asia - India (Peninsular plateau)"],
          ["", "Australia"],
          ["", "Antarctica"],
        ],
      },
      {
        type: "mnemonic",
        title: "Gondwana = “SAAAI”",
        text: "South America, Africa, Australia, Antarctica, India.",
        expand: ["Angaraland is the rest: North America, Europe, North Asia.", "India was in GONDWANA - so the old, hard parts of Rajasthan are Gondwana too."],
      },
    ],
  },
  {
    id: "tethys",
    title: "Tethys Sea: a geosyncline",
    blocks: [
      {
        type: "text",
        text: "The Tethys Sea lay between Angaraland and Gondwanaland. It was a GEOSYNCLINE: a long, shallow sea-trough that kept sinking while rivers from both lands filled it with thick layers of sediment.",
      },
      { type: "diagram", diagram: "geosyncline", caption: "Press Next to watch the trough fill, fold and rise." },
      {
        type: "points",
        title: "Three things India got from the Tethys bed",
        items: [
          "HIMALAYA - Tethys sediment squeezed and folded when the Indian plate pushed into the Eurasian plate (young fold mountains).",
          "NORTHERN GREAT PLAIN - Himalayan rivers (ice-melt) dropped alluvium into the trough left in front of the new mountains.",
          "THAR DESERT - the western part of the old sea bed, lifted up; it kept marine sediment and salt lakes.",
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "Your line, cleaned up",
        text: "The Thar formed over the ancient Tethys Sea: the Indian plate's collision with the Eurasian plate lifted the sea bed, leaving thick marine sediment and saline lakes (Sambhar, Didwana, Pachpadra, Lunkaransar).",
      },
    ],
  },
  {
    id: "gt-formula",
    title: "Formation of Rajasthan: the GT formula",
    blocks: [
      {
        type: "table",
        head: ["", "Region", "Era (book)", "Part of India's"],
        rows: [
          ["G", "Aravalli range", "Pre-Cambrian - OLDEST", "Peninsular plateau"],
          ["G", "Hadoti plateau", "Cretaceous", "Peninsular plateau"],
          ["T", "Thar desert", "Tertiary", "Northern Great Plain"],
          ["T", "Eastern plain", "Pleistocene - NEWEST", "Northern Great Plain"],
        ],
      },
      { type: "diagram", diagram: "age-ladder", caption: "Put the four regions in order, oldest at the top." },
      {
        type: "mnemonic",
        title: "Age order: “Aaj Hum Thar Padhenge”",
        text: "Aravalli → Hadoti → Thar → Plain (Eastern).",
        expand: ["Pre-Cambrian → Cretaceous → Tertiary → Pleistocene", "Both G regions are older than both T regions."],
      },
      { type: "diagram", diagram: "profile", caption: "Side view, west to east. Tap a part." },
      {
        type: "callout",
        tone: "trap",
        title: "Exam trap",
        text: "Some coaching keys call the south-eastern (Hadoti) plateau a 'Tethys remnant'. By the GT formula used in your book and lectures, Hadoti is GONDWANA. Tethys = Thar + Eastern plain.",
      },
    ],
  },
  {
    id: "lava",
    title: "Magma, lava, sill, dyke and the lava plateau",
    blocks: [
      { type: "diagram", diagram: "volcano", caption: "Tap each label in the cross-section." },
      {
        type: "points",
        items: [
          "MAGMA = melted rock below the surface.  LAVA = the same melted rock once it comes out.",
          "SILL = magma that spreads sideways and hardens BETWEEN rock layers (a flat sheet).",
          "DYKE = magma that hardens in a VERTICAL crack, cutting across the layers.",
          "LAVA PLATEAU = flat high land built when lava pours out of long cracks (fissures) again and again and cools in layers (basalt).",
          "Rajasthan link: the Hadoti plateau (Kota, Bundi, Baran, Jhalawar) is part of the Malwa plateau - Vindhyan sandstone with Deccan-trap lava (basalt) → black soil.",
        ],
      },
    ],
  },
  {
    id: "saraswati",
    title: "Lost river Saraswati and the spread of the Thar",
    blocks: [
      { type: "diagram", diagram: "saraswati", caption: "Switch between Before and After the tectonic shift." },
      {
        type: "points",
        items: [
          "The Saraswati came from the Himalaya and flowed through Rajasthan. Its dry bed today is the Ghaggar (Ghaggar-Hakra).",
          "A tectonic shift took its water: the Sutlej turned WEST (to the Indus), the Yamuna turned EAST (to the Ganga).",
          "With no glacier water the fertile valley dried; the river's own sand was blown into dunes - the Thar spread.",
          "Kalibangan (Hanumangarh) - a Harappan town on its bank.",
          "At Prayagraj (Triveni Sangam) the Ganga and Yamuna meet; the Saraswati is the 'invisible' third river (belief).",
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "Proofs that the Thar was once sea / green",
        text: "Salt lakes: Sambhar (India's largest inland salt lake), Didwana, Pachpadra, Lunkaransar.  Akal Wood Fossil Park, Jaisalmer: tree fossils about 180 million years old.  Harappan towns (Kalibangan) on a river that is now dry.",
      },
      { type: "diagram", diagram: "gt-map", props: { layer: "proofs" }, caption: "Proof sites on the map. Tap a marker." },
    ],
  },
  {
    id: "inland",
    title: "Normal river vs inland river",
    blocks: [
      { type: "diagram", diagram: "inland-river" },
      {
        type: "points",
        items: [
          "Normal river: reaches a sea. Chambal → Yamuna → Ganga → Bay of Bengal.  Luni → Rann of Kutch (Arabian Sea side).",
          "Inland river: ends in the land - soaks into sand or ends in a salt lake. Rajasthan: Ghaggar, Kantli (Jhunjhunu), Kakni (Jaisalmer).",
          "Why so many inland rivers here: low rain + sandy, flat land + no slope to the sea → water soaks in or evaporates first.",
        ],
      },
    ],
  },
  {
    id: "india-3",
    title: "India's 3 big land divisions, side by side",
    blocks: [
      {
        type: "table",
        head: ["", "Himalaya", "Northern Great Plain", "Peninsular plateau"],
        rows: [
          ["Made from", "Tethys sediment, folded", "River alluvium filling the Tethys trough", "A block of Gondwanaland"],
          ["Age", "Young", "Youngest (still forming)", "Oldest"],
          ["Rocks", "Sedimentary, folded", "Soft alluvium", "Hard crystalline (igneous, metamorphic)"],
          ["Rivers", "Snow-fed, all year", "Fed by Himalayan rivers", "Rain-fed, seasonal"],
          ["Rajasthan part", "None", "Thar + Eastern plain (T)", "Aravalli + Hadoti (G)"],
        ],
      },
      {
        type: "points",
        title: "Peninsular plateau in 4 lines",
        items: [
          "A piece of Gondwanaland - oldest, hard crystalline rock.",
          "Water on 3 sides: Arabian Sea (W), Bay of Bengal (E), Indian Ocean (S).",
          "Edges: NW Aravalli, N Vindhya-Satpura, W Western Ghats (high), E Eastern Ghats (low, broken).",
          "Rivers old and rain-fed, mostly flow east (Narmada and Tapi flow west).",
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "Aravalli quick facts",
        text: "Among the oldest fold mountains of the world (Pre-Cambrian), worn down. Runs south-west → north-east (Mt Abu → Khetri → towards Delhi). Highest peak Guru Shikhar, 1,722 m (Mt Abu, Sirohi).",
      },
    ],
  },
];

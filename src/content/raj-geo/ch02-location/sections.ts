import type { Section } from "@/domain/types";

// Chapter 2 - Location and extent of Rajasthan (F6 lectures + book). From his notes.

export const sections: Section[] = [
  {
    id: "big-picture",
    title: "The whole chapter in two lines",
    blocks: [
      {
        type: "callout",
        tone: "key",
        title: "If you remember nothing else",
        text: "Rajasthan lies in NORTH-WEST India, 23°3'-30°12' N and 69°30'-78°17' E; the Tropic of Cancer touches only its southern tip (Dungarpur-Banswara). It is India's LARGEST state (3,42,239 km² = 10.41%), rhombus-shaped, with a 5,920 km boundary = 1,070 km with Pakistan + 4,850 km with 5 states.",
      },
      {
        type: "table",
        title: "Number card - learn these first",
        head: ["Fact", "Value", "Fact", "Value"],
        rows: [
          ["Latitude", "23°3' - 30°12' N", "Longitude", "69°30' - 78°17' E"],
          ["Latitude gap", "7°9'", "Longitude gap", "8°47'"],
          ["North-south length", "826 km", "East-west width", "869 km"],
          ["Area", "3,42,239 km²", "Share of India", "10.41%"],
          ["Total boundary", "5,920 km", "With Pakistan", "1,070 km (18%)"],
          ["Inter-state", "4,850 km (82%)", "Districts / divisions", "41 / 7"],
          ["Sunrise gap E-W", "35 min 8 s", "Tropic of Cancer", "~26 km, Banswara"],
          ["Longest state border", "MP 1,600 km", "Shortest state border", "Punjab 89 km"],
        ],
      },
      { type: "diagram", diagram: "geo-pairs", caption: "Match each number with its meaning.", props: { set: "numbers" } },
    ],
  },
  {
    id: "end-points",
    title: "Latitude, longitude and the 4 end points",
    blocks: [
      { type: "diagram", diagram: "extent-map", caption: "Tap an end point. Quiz mode asks you to find them." },
      {
        type: "table",
        head: ["Direction", "Village (tehsil)", "District", "Value"],
        rows: [
          ["North", "Konna", "Sri Ganganagar", "30°12' N"],
          ["South", "Borkunda (Kushalgarh)", "Banswara", "23°3' N"],
          ["West", "Katra (Sam)", "Jaisalmer", "69°30' E"],
          ["East", "Silana (Rajakhera)", "Dholpur", "78°17' E"],
        ],
      },
      {
        type: "mnemonic",
        title: "KO-BO-KA-SI  (N-S-W-E)",
        text: "Konna, Borkunda, Katra, Silana - say it as one word, going North, South, West, East.",
        expand: [
          "Latitude gap: 30°12' − 23°03' = 7°09' → 826 km north-south.",
          "Longitude gap: 78°17' − 69°30' → borrow 1° = 60': 77°77' − 69°30' = 8°47' → 869 km east-west.",
          "So Rajasthan is WIDER (869) than it is tall (826).",
        ],
      },
      {
        type: "points",
        title: "Where it sits",
        items: [
          "Northern + Eastern hemisphere (north of the Equator, east of Greenwich).",
          "North-west India. India itself: 8°4' N - 37°6' N, 68°7' E - 97°25' E (mainland).",
          "Middle point of Rajasthan: GAGRANA village, Nagaur (satellite, latest). Older books: LAMPOLAI, Nagaur. Either way, Nagaur = 'heart of Rajasthan'.",
        ],
      },
      { type: "diagram", diagram: "geo-pairs", caption: "Match each place with why it is famous.", props: { set: "points" } },
    ],
  },
  {
    id: "latitudes",
    title: "Main latitudes and climate zones",
    blocks: [
      { type: "diagram", diagram: "globe-lines", caption: "Tap a line or a zone." },
      {
        type: "points",
        items: [
          "Earth's axis is tilted 23½°, so the Tropics are at 23½° N/S and the polar circles at 90° − 23½° = 66½°.",
          "Latitudes: 181 (90 N + 90 S + Equator) but 179 lines - the poles are points.",
          "Longitudes: 360. All meet at the poles; 1° of longitude = 111 km at the Equator, 0 at the poles. (Latitudes stay ~111 km apart everywhere.)",
          "LATITUDE lines = CLIMATE lines (they decide heat). LONGITUDE lines = TIME lines.",
          "Torrid zone (between the Tropics): sun overhead at least once a year. Temperate (23½°-66½°): sun never overhead. Frigid (66½°-90°): 24-hour day / night.",
          "Rajasthan sits just NORTH of the Tropic → very hot summers, cold winters, big day-night gap.",
        ],
      },
      {
        type: "callout",
        tone: "fix",
        title: "Fix from your notes",
        text: "'111 km at the equator, 0 at the poles' is true for LONGITUDES (they meet at the poles), not latitudes.",
      },
    ],
  },
  {
    id: "seasons",
    title: "Solstices, equinoxes and the Tropic of Cancer",
    blocks: [
      { type: "diagram", diagram: "orbit", caption: "Tap a date on the orbit." },
      {
        type: "points",
        items: [
          "21 June - summer solstice: sun overhead on the Tropic of Cancer → LONGEST day in Rajasthan (~13 h 27 min at Banswara). Also International Day of Yoga (since 2015).",
          "22 December - winter solstice: sun over the Tropic of Capricorn → shortest day.",
          "21 March and 23 September - equinoxes: sun over the Equator, day = night.",
          "Tropic of Cancer (23°30' N) touches the southern tip of DUNGARPUR and runs through BANSWARA (Kushalgarh tehsil). Length in Rajasthan = 26 km (book value).",
          "Nearest city to the Tropic = BANSWARA. Borkunda (23°3') is just south of it, so almost all of Rajasthan is north of the Tropic.",
        ],
      },
      {
        type: "callout",
        tone: "trap",
        title: "Tropic of Cancer crosses 8 states",
        text: "Gujarat, RAJASTHAN, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram. In Rajasthan: Dungarpur + Banswara only.",
      },
    ],
  },
  {
    id: "time",
    title: "Longitude = time: 1° = 4 minutes",
    blocks: [
      { type: "diagram", diagram: "time-calc", caption: "Drag along the longitude line or pick a place." },
      {
        type: "points",
        items: [
          "Earth turns 360° in 24 h → 1° = 4 min, 1' = 4 s.",
          "Rajasthan 8°47' → 8 × 4 = 32 min, 47' × 4 s = 188 s = 3 min 8 s → 35 min 8 s. The sun rises in SILANA (Dholpur) 35 min 8 s BEFORE KATRA (Jaisalmer) - Earth spins west → east, so the east sees it first.",
          "IST meridian = 82°30' E (Mirzapur, UP) → IST = GMT + 5 h 30 min.",
          "Rajasthan is west of 82°30', so its sun time is BEHIND IST: Katra 13° → 52 min behind; Silana 4°13' → 16 min 52 s behind.",
          "India E-W 29°18' → 1 h 57 min 12 s (~2 h) - why the North-East asks for its own time zone.",
        ],
      },
    ],
  },
  {
    id: "area",
    title: "Area: India's largest state",
    blocks: [
      { type: "diagram", diagram: "area-compare" },
      {
        type: "points",
        items: [
          "3,42,239 km² = 1,32,139 sq miles = 10.41% of India.",
          "LARGEST state since 1 Nov 2000 (Chhattisgarh was cut out of MP). In 1956 Rajasthan got its present shape but was 2nd after MP.",
          "Same size class as Norway (3.85 lakh km²), Japan (3.78), Germany (3.57 - almost equal), Finland (3.38) and Poland (3.13). Book line: ≈ 2× Britain, 5× Sri Lanka, 17× Israel.",
          "41 districts, 7 divisions. (Aug 2023: 19 new districts + 3 divisions; 28 Dec 2024: 9 of those districts and all 3 new divisions cancelled.)",
          "Largest districts (classic): J-B-B-J = Jaisalmer, Bikaner, Barmer, Jodhpur. Smallest: D-D-D-P = Dholpur, Dausa, Dungarpur, Pratapgarh.",
        ],
      },
      {
        type: "callout",
        tone: "fix",
        title: "Fix from your notes",
        text: "'After 1 Nov 1956 Rajasthan became first' - not so. 1956 = present shape, but 2nd. First only on 1 Nov 2000.",
      },
      { type: "diagram", diagram: "geo-order", caption: "Put countries and districts in order of size.", props: { set: "countries" } },
      { type: "diagram", diagram: "location-timeline", caption: "Tap the oldest date first." },
    ],
  },
  {
    id: "shape",
    title: "Shape of Rajasthan and its districts",
    blocks: [
      {
        type: "text",
        text: "Rajasthan is a RHOMBUS (4 sides, angles not 90°), also called a KITE - said by T.H. Hendley. Corners: N Konna, E Silana, S Borkunda, W Katra.",
      },
      { type: "diagram", diagram: "district-shapes", caption: "Real district borders. Guess the district from its shape, then flip." },
      {
        type: "mnemonic",
        title: "One story for 8 shapes",
        text: "In HANUMANGARH a man sits on a SOFA, eating from a SIKAR BOWL; a KARAULI DUCK walks past a DAUSA BOW; a CHITTOR HORSE-SHOE hangs on a SQUARE TONK wall above a RECTANGLE BHILWARA bed; a RAJSAMAND TILAK on his forehead.",
        expand: [
          "Hanumangarh - sofa / chair",
          "Sikar - bowl / crescent",
          "Karauli - duck",
          "Dausa - bow",
          "Chittorgarh - horse-shoe",
          "Tonk - square",
          "Bhilwara - rectangle",
          "Rajsamand - tilak / water-drop",
        ],
      },
      { type: "diagram", diagram: "geo-pairs", caption: "Now match the shapes without the map.", props: { set: "shapes" } },
    ],
  },
  {
    id: "boundary",
    title: "Boundaries: 5,920 km",
    blocks: [
      { type: "diagram", diagram: "border-map", caption: "Pick a neighbour, or tap a district to see who it touches." },
      {
        type: "table",
        head: ["Neighbour", "Length", "Rajasthan districts on it"],
        rows: [
          ["Pakistan (Radcliffe line)", "1,070 km (18%)", "Ganganagar, Bikaner, Phalodi, Jaisalmer, Barmer (5)"],
          ["Madhya Pradesh", "1,600 km", "Dholpur, Karauli, Sawai Madhopur, Kota, Baran, Jhalawar, Chittorgarh, Bhilwara, Pratapgarh, Banswara (10)"],
          ["Haryana", "1,262 km", "Hanumangarh, Churu, Jhunjhunu, Sikar, Kotputli-Behror, Khairthal-Tijara, Alwar, Deeg (8)"],
          ["Gujarat", "1,022 km", "Banswara, Dungarpur, Udaipur, Sirohi, Jalore, Barmer (6)"],
          ["Uttar Pradesh", "877 km", "Deeg, Bharatpur, Dholpur (3)"],
          ["Punjab", "89 km", "Sri Ganganagar, Hanumangarh (2)"],
        ],
      },
      {
        type: "mnemonic",
        title: "States by length: “MaHa GUPta”",
        text: "M-H-G-U-P = MP > Haryana > Gujarat > UP > Punjab.",
        expand: [
          "1,600 + 1,262 + 1,022 + 877 + 89 = 4,850 km.",
          "MP (1,600) and Haryana (1,262) are EACH longer than the whole Pakistan border (1,070).",
          "Pakistan-border districts: 'GaBi PhaJaBa' = Ganganagar, Bikaner, Phalodi, Jaisalmer, Barmer.",
        ],
      },
      {
        type: "callout",
        tone: "fix",
        title: "Fix from your notes",
        text: "The Pakistan share is 18%, not 8%.",
      },
      { type: "diagram", diagram: "border-walk", caption: "Walk round the state. Choose the next border district." },
      { type: "diagram", diagram: "border-sort", caption: "Send each district to its neighbour.", props: { set: "neighbour" } },
    ],
  },
  {
    id: "radcliffe",
    title: "Radcliffe line and special border cases",
    blocks: [
      {
        type: "points",
        title: "Radcliffe line (India-Pakistan)",
        items: [
          "Drawn by Sir Cyril Radcliffe (Boundary Commission), announced 17 Aug 1947. Total India-Pakistan length 3,323 km.",
          "In Rajasthan it starts at HINDUMALKOT (Sri Ganganagar) and ends at BAKHASAR (Barmer).",
          "Pakistan provinces touching Rajasthan: 2 - PUNJAB (Pak) and SINDH.",
          "Longest Pakistan border: JAISALMER (464 km). Shortest: PHALODI. Dholpur = district HQ farthest from it.",
          "Durand line (1893) = Afghanistan-Pakistan. Not ours.",
        ],
      },
      {
        type: "points",
        title: "Special cases",
        items: [
          "Districts touching TWO states: Hanumangarh (Punjab + Haryana), Deeg (Haryana + UP), Dholpur (UP + MP), Banswara (MP + Gujarat).",
          "Pakistan + a state: Ganganagar (Punjab), Barmer (Gujarat).",
          "Meet MP TWICE: KOTA and CHITTORGARH.",
          "Longest inter-state border: JHALAWAR (~520 km, MP). Shortest: BARMER (14 km, Gujarat). Shortest with MP: Bhilwara (~16 km).",
          "Jaipur and Bharatpur no longer touch Haryana - those stretches went to Kotputli-Behror and Deeg (2023).",
        ],
      },
      {
        type: "callout",
        tone: "key",
        title: "Mangarh hills (Banswara)",
        text: "On the Rajasthan-Gujarat border, claimed by both. 17 Nov 1913: British troops fired on Bhil tribals gathered under GOVIND GURU - the Mangarh massacre, 'Jallianwala of the tribals', 6 years before Jallianwala Bagh (1919).",
      },
      { type: "diagram", diagram: "geo-order", caption: "Go down the line, then rank the borders.", props: { set: "line" } },
      { type: "diagram", diagram: "border-sort", caption: "The special cases RAS likes to ask.", props: { set: "special" } },
    ],
  },
];

import { useState } from "react";
import { DiagramFrame, PickChips, type DiagramProps } from "./Frame";
import { shuffle } from "./SortGame";

interface OrderSet {
  label: string;
  /** what to tap first */
  ask: string;
  /** in the right order: name and the fact shown when it is placed */
  items: [string, string][];
}
const SETS: Record<string, OrderSet> = {
  states: {
    label: "State borders",
    ask: "Longest border first",
    items: [
      ["Madhya Pradesh", "1,600 km"],
      ["Haryana", "1,262 km"],
      ["Gujarat", "1,022 km"],
      ["Uttar Pradesh", "877 km"],
      ["Punjab", "89 km"],
    ],
  },
  pakistan: {
    label: "Pakistan border",
    ask: "Longest Pakistan border first",
    items: [
      ["Jaisalmer", "464 km, longest"],
      ["Barmer", "2nd"],
      ["Sri Ganganagar", "3rd"],
      ["Bikaner", "4th"],
      ["Phalodi", "shortest"],
    ],
  },
  line: {
    label: "Radcliffe line",
    ask: "Go down the line, north to south",
    items: [
      ["Sri Ganganagar", "starts, Hindumalkot"],
      ["Bikaner", ""],
      ["Phalodi", "new district"],
      ["Jaisalmer", "longest part"],
      ["Barmer", "ends, Bakhasar"],
    ],
  },
  countries: {
    label: "Countries",
    ask: "Biggest area first",
    items: [
      ["Norway", "3.85 lakh sq km"],
      ["Japan", "3.78"],
      ["Germany", "3.57"],
      ["RAJASTHAN", "3.42"],
      ["Finland", "3.38"],
      ["Poland", "3.13"],
    ],
  },
  districts: {
    label: "Big districts",
    ask: "Largest district first (33-district list)",
    items: [
      ["Jaisalmer", "J"],
      ["Bikaner", "B"],
      ["Barmer", "B"],
      ["Jodhpur", "J"],
    ],
  },
  area: {
    label: "Land",
    ask: "Most LAND first",
    items: [
      ["Desert", "61.11%"],
      ["Eastern plain", "23%"],
      ["Aravalli", "9%"],
      ["Hadoti", "6.89%"],
    ],
  },
  people: {
    label: "People",
    ask: "Most PEOPLE first",
    items: [
      ["Desert", "about 40%"],
      ["Eastern plain", "about 39%"],
      ["Hadoti", "about 11%"],
      ["Aravalli", "about 10%"],
    ],
  },
  rain: {
    label: "Rain",
    ask: "Most RAIN first",
    items: [
      ["Hadoti", "80-100 cm"],
      ["Eastern plain", "60-80 cm"],
      ["Aravalli", "50-90 cm"],
      ["Desert", "under 25 to 50 cm"],
    ],
  },
  grains: {
    label: "Grains",
    ask: "Smallest grain first",
    items: [
      ["Clay", "under 0.002 mm"],
      ["Silt", "to 0.05 mm"],
      ["Sand", "to 2 mm, wind lifts it"],
      ["Gravel", "to 64 mm"],
      ["Boulder", "over 256 mm"],
    ],
  },
  rocks: {
    label: "Age",
    ask: "Oldest first",
    items: [
      ["Bap boulder clay", "25-30 crore years"],
      ["Akal wood fossils", "18 crore years"],
      ["Tethys sediments", "from 6.6 crore years"],
      ["The Thar as a desert", "from 26 lakh years"],
    ],
  },
  exports: {
    label: "Exports",
    ask: "Biggest export first (2024-25)",
    items: [
      ["Engineering goods", "19,849 crore"],
      ["Gems and jewellery", "17,568 crore"],
      ["Metal", "3rd in the list"],
      ["Textiles", "9,701 crore"],
      ["Handicrafts", "8,444 crore"],
    ],
  },
  parts: {
    label: "Industry",
    ask: "Biggest part of industry first",
    items: [
      ["Manufacturing", "40.5%"],
      ["Construction", "35.0%"],
      ["Mining", "12.4%"],
      ["Power, gas, water", "12.0%"],
    ],
  },
  towns: {
    label: "Town share",
    ask: "Most people in TOWNS first, by share",
    items: [
      ["Kota", "60.3%"],
      ["Jaipur", "52.4%"],
      ["Ajmer", "40.1%"],
      ["Jodhpur", "34.3%"],
      ["Bikaner", "33.9%"],
    ],
  },
  tribes: {
    label: "Tribes",
    ask: "Largest tribe first",
    items: [
      ["Meena", "47.0%"],
      ["Bhil", "44.4%"],
      ["Garasia", "3.4%"],
      ["Sahariya", "1.2%"],
      ["Damor", "1.0%"],
      ["Kathodi", "0.05%"],
    ],
  },
  faiths: {
    label: "Religions",
    ask: "Most people first",
    items: [
      ["Hindu", "88.49%"],
      ["Muslim", "9.07%"],
      ["Sikh", "1.27%"],
      ["Jain", "0.91%"],
      ["Christian", "0.14%"],
    ],
  },
  thermal: {
    label: "Coal stations",
    ask: "Biggest station first",
    items: [
      ["Suratgarh", "2,820 MW"],
      ["Chhabra", "2,320 MW"],
      ["Kawai", "1,320 MW"],
      ["Kota", "1,240 MW"],
      ["Kalisindh", "1,200 MW"],
    ],
  },
  chambal: {
    label: "Chambal dams",
    ask: "From SOUTH to NORTH",
    items: [
      ["Gandhi Sagar", "115 MW, MP"],
      ["Rana Pratap Sagar", "172 MW"],
      ["Jawahar Sagar", "99 MW"],
      ["Kota Barrage", "No power"],
    ],
  },
  windstates: {
    label: "Wind states",
    ask: "Most wind plants first",
    items: [
      ["Gujarat", "1st"],
      ["Tamil Nadu", "2nd"],
      ["Karnataka", "3rd"],
      ["Maharashtra", "4th"],
      ["Rajasthan", "5th"],
    ],
  },
  temples: {
    label: "Temples",
    ask: "Most Indian visits first (2025)",
    items: [
      ["Khatu Shyam", "258 lakh"],
      ["Pushkar", "132 lakh"],
      ["Sanwaliya Seth", "119 lakh"],
      ["Ajmer Dargah", "85 lakh"],
      ["Ramdevra", "72 lakh"],
    ],
  },
  abroad: {
    label: "Foreign visits",
    ask: "Most foreign visits first (2025)",
    items: [
      ["Jaipur", "5.60 lakh"],
      ["Udaipur", "4.71 lakh"],
      ["Jodhpur", "1.89 lakh"],
      ["Jaisalmer", "1.54 lakh"],
      ["Dausa", "0.84 lakh"],
    ],
  },
  belt: {
    label: "Bangar belt",
    ask: "Go from south to north",
    items: [
      ["Luni basin", "L"],
      ["Nagauri upland", "N"],
      ["Shekhawati", "S"],
      ["Ghaggar plain", "G"],
    ],
  },
};
const GROUPS = [
  ["states", "pakistan", "line", "countries", "districts"],
  ["area", "people", "rain", "grains", "rocks", "belt"],
  ["exports", "parts"],
  ["thermal", "chambal", "windstates"],
  ["temples", "abroad"],
  ["towns", "tribes", "faiths"],
];

/** Tap the names in the right order; each right tap shows its number. */
export default function GeoOrder({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "states";
  const group = GROUPS.find((g) => g.includes(first))!;
  const [set, setSet] = useState(first);
  const [cards, setCards] = useState(() => shuffle(SETS[first]!.items));
  const [done, setDone] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const [clean, setClean] = useState(true);
  const [won, setWon] = useState<string[]>([]);
  const { ask, items } = SETS[set]!;
  const start = (s: string) => {
    setSet(s);
    setCards(shuffle(SETS[s]!.items));
    setDone(0);
    setWrong(null);
    setClean(true);
  };
  const over = done === items.length;
  return (
    <DiagramFrame
      title="Put them in order"
      controls={
        <span className="chip">
          {won.length} of {group.length} lists
        </span>
      }
      info={
        over ? (
          <div className="row">
            <span className={`chip ${clean ? "good" : "bad"}`}>{clean ? "All right" : "Try once more"}</span>
            <button type="button" className="btn small primary" onClick={() => start(clean ? group[(group.indexOf(set) + 1) % group.length]! : set)}>
              {clean ? "Next list" : "Again"}
            </button>
          </div>
        ) : wrong ? (
          <span>
            <span className="chip bad">No</span> {wrong} comes later.
          </span>
        ) : (
          <span className="muted">Tap number {done + 1}.</span>
        )
      }
    >
      <PickChips items={group.map((k) => [k, SETS[k]!.label])} value={set} onPick={(k) => start(k ?? set)} />
      <div style={{ margin: "12px 0 8px" }}>
        <strong>{ask}</strong>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        {items.map(([name, fact], i) => (
          <div key={name} style={{ display: "grid", gridTemplateColumns: "22px 1fr", gap: 8, alignItems: "center" }}>
            <strong>{i + 1}</strong>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 8,
                minHeight: 34,
                padding: "6px 10px",
                borderRadius: 8,
                background: "var(--surface-2)",
              }}
            >
              <strong>{i < done ? name : "?"}</strong>
              <span className="muted" style={{ textAlign: "right" }}>
                {i < done ? fact : ""}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
        {cards.map(([name]) => {
          const placed = items.findIndex((x) => x[0] === name) < done;
          return (
            <button
              key={name}
              type="button"
              className={`check-opt${placed ? " right" : wrong === name ? " wrong" : ""}`}
              onClick={() => {
                if (placed) return;
                if (name !== items[done]![0]) {
                  setWrong(name);
                  setClean(false);
                  return;
                }
                setWrong(null);
                setDone(done + 1);
                if (done === items.length - 1 && clean && !won.includes(set)) setWon([...won, set]);
              }}
            >
              {name}
            </button>
          );
        })}
      </div>
    </DiagramFrame>
  );
}

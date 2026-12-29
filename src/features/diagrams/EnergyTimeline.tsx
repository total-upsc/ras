import type { DiagramProps } from "./Frame";
import TimelineGame, { type Dated } from "./TimelineGame";

const SETS: Record<string, { title: string; span: [number, number]; ticks: number[]; items: Dated[] }> = {
  story: {
    title: "Story of energy",
    span: [1968, 2030],
    ticks: [1980, 2000, 2020],
    items: [
      { name: "Rawatbhata unit 1", year: 1973, by: "Now shut" },
      { name: "Kota thermal", year: 1983, by: "First thermal" },
      { name: "Anta gas", year: 1989, by: "First gas" },
      { name: "Amar Sagar wind", year: 1999, by: "First wind" },
      { name: "Board cut into five", year: 2000.5, by: "Five companies", when: "19 July 2000" },
      { name: "RREC", year: 2002.6, by: "Renewable energy", when: "9 Aug 2002" },
      { name: "Padampur biomass", year: 2003.8, by: "First biomass", when: "2003" },
      { name: "Banswara nuclear stone", year: 2025.7, by: "2,800 MW", when: "25 Sept 2025" },
      { name: "Refinery opens", year: 2026.5, by: "Pachpadra", when: "4 July 2026" },
    ],
  },
  policy: {
    title: "Policies and schemes",
    span: [2009, 2028],
    ticks: [2010, 2015, 2020, 2025],
    items: [
      { name: "First solar policy", year: 2011, by: "State" },
      { name: "Second solar policy", year: 2014, by: "State" },
      { name: "UDAY", year: 2015.8, by: "Saves the discoms", when: "5 Nov 2015" },
      { name: "SAUBHAGYA", year: 2017.7, by: "Power to every home", when: "25 Sept 2017" },
      { name: "PM-KUSUM", year: 2019.2, by: "Farmers", when: "8 March 2019" },
      { name: "Third solar policy", year: 2019.96, by: "Asked in 2021", when: "18 Dec 2019" },
      { name: "Biomass, hydrogen policy", year: 2023.75, by: "Two on one day", when: "29 Sept 2023" },
      { name: "PM Surya Ghar", year: 2024.1, by: "Roof solar", when: "13 Feb 2024" },
      { name: "Clean energy policy", year: 2024.9, by: "125 GW", when: "2024" },
    ],
  },
};

/** Energy story and policies, oldest first. */
export default function EnergyTimeline({ props }: DiagramProps) {
  const s = SETS[(props?.set as string) ?? "story"]!;
  return <TimelineGame title={s.title} items={s.items} span={s.span} ticks={s.ticks} thing="card" />;
}

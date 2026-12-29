import type { DiagramProps } from "./Frame";
import TimelineGame, { type Dated } from "./TimelineGame";

const SETS: Record<string, { title: string; span: [number, number]; ticks: number[]; items: Dated[] }> = {
  unesco: {
    title: "World Heritage story",
    span: [1980, 2032],
    ticks: [1990, 2000, 2010, 2020],
    items: [
      { name: "Keoladeo", year: 1985, by: "Natural" },
      { name: "Jantar Mantar", year: 2010, by: "Jaipur" },
      { name: "Six hill forts", year: 2013, by: "One entry" },
      { name: "Jaipur city", year: 2019, by: "Walled city" },
      { name: "Sarnath", year: 2026, by: "India's 45th" },
    ],
  },
  office: {
    title: "Offices and policies",
    span: [1950, 2032],
    ticks: [1960, 1980, 2000, 2020],
    items: [
      { name: "Tourism Department", year: 1956, by: "State" },
      { name: "RTDC", year: 1979.3, by: "Hotels, trains", when: "1 April 1979" },
      { name: "Industry status", year: 1989.2, by: "M. Yunus", when: "4 March 1989" },
      { name: "RITTMAN", year: 1996, by: "Training" },
      { name: "First tourism policy", year: 2001, by: "State" },
      { name: "State Fair Authority", year: 2011, by: "Fairs" },
      { name: "New tourism policy", year: 2025.9, by: "Newest", when: "7 Dec 2025" },
    ],
  },
  train: {
    title: "Royal trains",
    span: [1978, 2014],
    ticks: [1980, 1990, 2000, 2010],
    items: [
      { name: "Palace on Wheels", year: 1982, by: "The first" },
      { name: "Royal Orient", year: 1994, by: "1994-95" },
      { name: "Village on Wheels", year: 2004, by: "Rural" },
      { name: "Heritage on Wheels", year: 2006, by: "Heritage" },
      { name: "Royal Rajasthan on Wheels", year: 2009, by: "Newest" },
    ],
  },
};

/** World Heritage, tourism offices and royal trains, oldest first. */
export default function TourTimeline({ props }: DiagramProps) {
  const s = SETS[(props?.set as string) ?? "unesco"]!;
  return <TimelineGame title={s.title} items={s.items} span={s.span} ticks={s.ticks} thing="card" />;
}

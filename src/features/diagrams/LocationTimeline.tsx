import type { DiagramProps } from "./Frame";
import TimelineGame, { type Dated } from "./TimelineGame";

const DATES: Dated[] = [
  { name: "Durand line", year: 1893, by: "Afghanistan and Pakistan, not ours" },
  { name: "Mangarh massacre", year: 1913, by: "17 November, Govind Guru" },
  { name: "Radcliffe line", year: 1947, by: "17 August" },
  { name: "Greater Rajasthan", year: 1949, by: "30 March, Rajasthan Day" },
  { name: "Present shape", year: 1956, by: "1 November, but 2nd in area" },
  { name: "Largest state", year: 2000, by: "1 November, Chhattisgarh left MP" },
  { name: "First Yoga Day", year: 2015, by: "21 June, the longest day" },
  { name: "19 new districts", year: 2023, by: "August" },
  { name: "9 of them cancelled", year: 2024, by: "28 December, so 41 districts" },
];

/** The dates of the location chapter, oldest first. */
export default function LocationTimeline(_: DiagramProps) {
  return <TimelineGame title="Oldest first" items={DATES} span={[1886, 2032]} ticks={[1900, 1950, 2000]} thing="date" />;
}

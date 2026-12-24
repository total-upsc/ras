import type { DiagramProps } from "./Frame";
import TimelineGame, { type Dated } from "./TimelineGame";

const ITEMS: Dated[] = [
  { name: "Hindustan Zinc (HZL)", year: 1966, by: "Udaipur" },
  { name: "Hindustan Copper (HCL)", year: 1967, by: "Khetri" },
  { name: "RSMML, the state company", year: 1974, by: "Udaipur" },
  { name: "First mineral policy", year: 1978, by: "Rajasthan" },
  { name: "Mangala oil is found", year: 2004, by: "Barmer" },
  { name: "Mangala oil starts", year: 2009, by: "29 August" },
  { name: "Refinery work starts", year: 2018, by: "16 January, Pachpadra" },
  { name: "New Mineral and M-Sand policies", year: 2024, by: "December" },
  { name: "Refinery starts running", year: 2026, by: "22 June; dedicated 4 July" },
];

/** Companies, policies and oil, oldest first. */
export default function MineralTimeline(_: DiagramProps) {
  return <TimelineGame title="Oldest event first" items={ITEMS} span={[1960, 2030]} ticks={[1970, 1990, 2010]} thing="event" />;
}

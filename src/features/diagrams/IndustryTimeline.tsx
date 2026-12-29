import type { DiagramProps } from "./Frame";
import TimelineGame, { type Dated } from "./TimelineGame";

const STEPS: Dated[] = [
  { name: "Krishna cotton mill", year: 1889, by: "Beawar" },
  { name: "Lakheri cement", year: 1916, by: "Bundi", when: "1916-17" },
  { name: "Bhopalsagar sugar mill", year: 1932, by: "Chittorgarh" },
  { name: "RFC", year: 1955, by: "Loans" },
  { name: "RAJSICO", year: 1961, by: "Small industry" },
  { name: "Hindustan Zinc", year: 1966, by: "Udaipur" },
  { name: "RIICO", year: 1980, by: "Industrial land" },
  { name: "RUDA", year: 1995, by: "Village work" },
  { name: "RIPS 2024", year: 2024, by: "October" },
  { name: "Pachpadra refinery starts", year: 2026, by: "Balotra" },
];

/** First factories and bodies, oldest first. */
export default function IndustryTimeline(_: DiagramProps) {
  return <TimelineGame title="Oldest first" items={STEPS} span={[1880, 2032]} ticks={[1900, 1950, 2000]} thing="step" />;
}

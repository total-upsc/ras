import type { DiagramProps } from "./Frame";
import TimelineGame, { type Dated } from "./TimelineGame";

const PROJECTS: Dated[] = [
  { name: "Gang canal opens", year: 1927, by: "Maharaja Ganga Singh" },
  { name: "Tennessee Valley project", year: 1933, by: "first in the world" },
  { name: "Damodar Valley project", year: 1948, by: "first in India" },
  { name: "IGNP foundation stone", year: 1958, by: "G.B. Pant, 31 March" },
  { name: "First water in the IGNP", year: 1961, by: "S. Radhakrishnan" },
  { name: "Rajasthan canal gets a new name", year: 1984, by: "Indira Gandhi canal, 2 November" },
  { name: "Sidhmukh canal ready", year: 2002, by: "European Union, then NABARD" },
  { name: "Narmada water comes", year: 2008, by: "Silu village, Jalore" },
  { name: "Ram Jal Setu foundation stone", year: 2024, by: "17 December, Jaipur" },
];
const SCHEMES: Dated[] = [
  { name: "Swajal Dhara", year: 2002, by: "drinking water for villages" },
  { name: "State Water Policy", year: 2010, by: "18 February" },
  { name: "MJSA 1.0", year: 2016, by: "27 January, Garda-Khedi" },
  { name: "Jal Jeevan Mission", year: 2019, by: "15 August, tap in every rural home" },
  { name: "Atal Bhujal", year: 2020, by: "1 April, with the World Bank" },
  { name: "Rajiv Gandhi Jal Sanchay, phase 2", year: 2023, by: "22 March, World Water Day" },
  { name: "MJSA 2.0", year: 2024, by: "5 lakh structures" },
  { name: "State Water Plan 2047", year: 2026, by: "July" },
];

/** Irrigation projects or water schemes, oldest first. */
export default function WaterTimeline({ props }: DiagramProps) {
  return props?.set === "schemes" ? (
    <TimelineGame title="Oldest water scheme first" items={SCHEMES} span={[2000, 2028]} ticks={[2005, 2015, 2025]} thing="scheme" />
  ) : (
    <TimelineGame title="Oldest project first" items={PROJECTS} span={[1915, 2030]} ticks={[1930, 1960, 1990, 2020]} thing="one" />
  );
}

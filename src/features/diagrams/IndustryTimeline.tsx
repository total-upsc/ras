import type { DiagramProps } from "./Frame";
import TimelineGame, { type Dated } from "./TimelineGame";

const STEPS: Dated[] = [
  { name: "Krishna cotton mill", year: 1889, by: "Beawar" },
  { name: "Lakheri cement", year: 1915, by: "Bundi" },
  { name: "Bhopalsagar sugar mill", year: 1932, by: "Chittorgarh" },
  { name: "RFC", year: 1955, by: "Loans" },
  { name: "RAJSICO", year: 1961, by: "Small industry" },
  { name: "Hindustan Zinc", year: 1966, by: "Udaipur" },
  { name: "Umaid Mills", year: 1939, by: "Pali" },
  { name: "RIICO", year: 1969, by: "Industrial land" },
  { name: "RUDA", year: 1995, by: "Village work" },
  { name: "RIPS 2024", year: 2024, by: "October" },
  { name: "Pachpadra refinery starts", year: 2026, by: "Balotra" },
];

const CENSUS: Dated[] = [
  { name: "First modern count", year: 1872, by: "Lord Mayo" },
  { name: "Count every ten years", year: 1881, by: "Lord Ripon" },
  { name: "Last count of all castes", year: 1931, by: "Next in 2027" },
  { name: "Census Act", year: 1948, by: "Law" },
  { name: "State population policy", year: 2000.05, when: "20 Jan 2000", by: "Rajasthan" },
  { name: "National population policy", year: 2000.13, when: "15 Feb 2000", by: "India" },
  { name: "15th census", year: 2011, by: "The exam numbers" },
  { name: "First digital census", year: 2027, by: "16th" },
];
const HELP: Dated[] = [
  { name: "First industrial policy", year: 1978, by: "State" },
  { name: "BIP", year: 1991, by: "Brings investors" },
  { name: "Resurgent Rajasthan 1", year: 2008, by: "Summit" },
  { name: "Resurgent Rajasthan 2", year: 2015.9, when: "Nov 2015", by: "Summit" },
  { name: "Laghu Udyog Protsahan", year: 2019.95, when: "Dec 2019", by: "Cheaper loans" },
  { name: "RIDCO", year: 2022.2, when: "Mar 2022", by: "Corridor company" },
  { name: "Invest Rajasthan", year: 2022.8, when: "Oct 2022", by: "Summit" },
  { name: "Rising Rajasthan", year: 2024.9, when: "Dec 2024", by: "Summit, Jaipur" },
  { name: "Vishwakarma Yuva Udyami", year: 2025.7, when: "Sept 2025", by: "Cheaper loans" },
  { name: "New industrial policy", year: 2026.4, when: "June 2026", by: "4 G" },
];

/** First factories, summits and policies, or the story of the census, oldest first. */
export default function IndustryTimeline({ props }: DiagramProps) {
  if (props?.set === "census") return <TimelineGame title="Story of the census" items={CENSUS} span={[1866, 2032]} ticks={[1900, 1950, 2000]} thing="card" />;
  if (props?.set === "help")
    return <TimelineGame title="Policies and summits" items={HELP} span={[1974, 2030]} ticks={[1980, 1990, 2000, 2010, 2020]} thing="card" />;
  return <TimelineGame title="Oldest first" items={STEPS} span={[1880, 2032]} ticks={[1900, 1950, 2000]} thing="step" />;
}

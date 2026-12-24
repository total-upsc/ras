import type { DiagramProps } from "./Frame";
import TimelineGame, { type Dated } from "./TimelineGame";

const PROGRAMMES: Dated[] = [
  { name: "Tendu leaves nationalised", year: 1974, by: "Bidi leaves" },
  { name: "Desert afforestation", year: 1977, when: "1977-78", by: "With DDP" },
  { name: "Vrikshamitra award", year: 1986, by: "Centre" },
  { name: "Operation Khejri", year: 1991, by: "Desert districts" },
  { name: "Aravalli afforestation", year: 1992, by: "Japan, 10 districts" },
  { name: "Amrita Devi award", year: 1994, by: "Rajasthan" },
  { name: "Biodiversity project, phase 1", year: 2003, by: "Japan, 18 districts" },
  { name: "Harit Rajasthan", year: 2009, by: "Mass planting" },
  { name: "Kailash Sankhla award", year: 2010, by: "Tiger Man of India" },
  { name: "Biodiversity project, phase 2", year: 2011, by: "Japan, 15 districts" },
  { name: "Van Dhan (state)", year: 2015, by: "Income from the forest" },
  { name: "Ghar Ghar Aushadhi", year: 2021, by: "1 August, T-A-K-G" },
  { name: "French forest project", year: 2023, by: "AFD, 13 districts" },
];
const LAWS: Dated[] = [
  { name: "Second national forest policy", year: 1952, by: "First one: 1894" },
  { name: "Rajasthan Forest Act", year: 1953, by: "State law" },
  { name: "Wildlife Protection Act", year: 1972, by: "Changed in 2022" },
  { name: "Project Tiger", year: 1973, by: "One year after the Wildlife Act" },
  { name: "Crocodile project", year: 1975, by: "Centre" },
  { name: "Forest Conservation Act", year: 1980, by: "Renamed in 2023" },
  { name: "Environment Protection Act", year: 1986, by: "After Bhopal" },
  { name: "Third national forest policy", year: 1988, by: "Target 33%" },
  { name: "Project Elephant", year: 1992, by: "Centre" },
  { name: "Biological Diversity Act", year: 2002, by: "State Board: 2010" },
  { name: "First state forest policy", year: 2010, by: "18 February" },
  { name: "Godawan project", year: 2013, by: "Rajasthan" },
  { name: "Second state forest policy", year: 2023, by: "5 June" },
];

/** Programmes or laws, oldest first. */
export default function ForestTimeline({ props }: DiagramProps) {
  return props?.set === "laws" ? (
    <TimelineGame title="Oldest law first" items={LAWS} span={[1945, 2030]} ticks={[1960, 1980, 2000, 2020]} thing="card" />
  ) : (
    <TimelineGame title="Oldest programme first" items={PROGRAMMES} span={[1970, 2028]} ticks={[1980, 2000, 2020]} thing="card" />
  );
}

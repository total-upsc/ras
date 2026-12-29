import type { DiagramProps } from "./Frame";
import TimelineGame, { type Dated } from "./TimelineGame";

const POLICY: Dated[] = [
  { name: "RARI, Durgapura", year: 1943, by: "Main state institute" },
  { name: "CAZRI", year: 1959, by: "Jodhpur" },
  { name: "First farm university", year: 1987, by: "Bikaner" },
  { name: "Mustard centre", year: 1993, by: "Sewar" },
  { name: "Udaipur farm university", year: 1999, by: "MPUAT" },
  { name: "Seed spices centre", year: 2000, by: "Tabiji" },
  { name: "State farm policy", year: 2013.5, when: "2013", by: "26 June" },
  { name: "First GRAM", year: 2016.9, when: "Nov 2016", by: "Jaipur" },
  { name: "Second GRAM", year: 2017.4, when: "May 2017", by: "Kota" },
  { name: "Organic farming policy", year: 2017.5, when: "June 2017", by: "State" },
  { name: "Third GRAM", year: 2017.9, when: "Nov 2017", by: "Udaipur" },
  { name: "Krishak Kalyan Kosh", year: 2019.9, when: "Dec 2019", by: "7,500 crore rupees" },
];
const SCHEMES: Dated[] = [
  { name: "Gopal", year: 1990, by: "Better breeds" },
  { name: "Kamdhenu", year: 1997, when: "1997-98", by: "Breeding centres" },
  { name: "Avika Kavach", year: 2004, by: "Sheep and goat insurance" },
  { name: "Free animal medicine", year: 2012, by: "15 August" },
  { name: "Bhamashah Pashu Bima", year: 2016, by: "Insurance help" },
  { name: "Gaushala biogas", year: 2018, by: "Half the cost" },
  { name: "Milk help, Sambal", year: 2019.1, when: "Feb 2019", by: "Extra money a litre" },
  { name: "Nandi Gaushala", year: 2019.7, when: "Aug 2019", by: "90:10 sharing" },
  { name: "Kamdhenu Bima", year: 2023, by: "2 animals a family" },
  { name: "Mangla Pashu Bima", year: 2024, when: "2024-25", by: "21 lakh animals" },
];

/** Farm policies or animal schemes, oldest first. */
export default function FarmTimeline({ props }: DiagramProps) {
  return props?.set === "schemes" ? (
    <TimelineGame title="Oldest scheme first" items={SCHEMES} span={[1986, 2028]} ticks={[1990, 2000, 2010, 2020]} thing="scheme" />
  ) : (
    <TimelineGame title="Oldest first" items={POLICY} span={[1936, 2026]} ticks={[1940, 1960, 1980, 2000, 2020]} thing="card" />
  );
}

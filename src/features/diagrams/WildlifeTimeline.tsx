import type { DiagramProps } from "./Frame";
import TimelineGame, { type Dated } from "./TimelineGame";

const SETS: Record<string, { title: string; items: Dated[]; span: [number, number]; ticks: number[] }> = {
  laws: {
    title: "Oldest law first",
    span: [1968, 2028],
    ticks: [1980, 2000, 2020],
    items: [
      { name: "Wildlife Protection Act", year: 1972, by: "In Rajasthan from 1 September 1973" },
      { name: "Project Tiger", year: 1973, by: "First head: Kailash Sankhla" },
      { name: "Environment Protection Act", year: 1986, by: "Eco-sensitive zones" },
      { name: "Conservation reserves added", year: 2002, by: "Community reserves too" },
      { name: "NTCA is made", year: 2006, by: "For tiger reserves" },
      { name: "State Biodiversity Board", year: 2010, by: "Jaipur" },
      { name: "Project Leopard", year: 2017, by: "Jhalana, first in India" },
      { name: "Six schedules become four", year: 2022, by: "In force 1 April 2023" },
      { name: "Project Caracal", year: 2026, by: "April" },
    ],
  },
  tigers: {
    title: "The tiger story",
    span: [1970, 2028],
    ticks: [1980, 2000, 2020],
    items: [
      { name: "Ranthambore joins Project Tiger", year: 1973, by: "No. 1" },
      { name: "Sariska joins Project Tiger", year: 1978, by: "No. 2" },
      { name: "Sariska is empty", year: 2005, by: "Poaching" },
      { name: "First tiger flown to Sariska", year: 2008, by: "28 June" },
      { name: "Mukundara tiger reserve", year: 2013, by: "No. 3" },
      { name: "Ramgarh Vishdhari reserve", year: 2022, by: "No. 4, Bundi" },
      { name: "Dholpur-Karauli reserve", year: 2023, by: "No. 5" },
      { name: "Pench tigress comes by air", year: 2025, by: "December, to Ramgarh Vishdhari" },
    ],
  },
  godawan: {
    title: "Saving the godawan",
    span: [1978, 2028],
    ticks: [1990, 2010],
    items: [
      { name: "Becomes the state bird", year: 1981, by: "21 May" },
      { name: "Project starts", year: 2013, by: "Rajasthan" },
      { name: "Eggs taken from the wild", year: 2019, by: "Raised at Sam and Ramdevra" },
      { name: "First chick bred in captivity", year: 2023, by: "March" },
      { name: "First birds set free", year: 2026, by: "4 October, Desert NP" },
    ],
  },
};

/** Laws, tigers or the godawan, oldest first. */
export default function WildlifeTimeline({ props }: DiagramProps) {
  const s = SETS[(props?.set as string) ?? "laws"]!;
  return <TimelineGame title={s.title} items={s.items} span={s.span} ticks={s.ticks} thing="card" />;
}

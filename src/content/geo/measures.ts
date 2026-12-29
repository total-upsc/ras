import { PEOPLE, type People } from "./people";

export type Measure = "people" | "growth" | "sex" | "literacy" | "density" | "st";
interface Info {
  label: string;
  /** what the ladder asks */
  ask: string;
  unit: string;
  state: string;
}
export const MEASURES: Record<Measure, Info> = {
  people: { label: "People", ask: "most people", unit: " lakh", state: "685 lakh in all" },
  growth: { label: "Growth", ask: "fastest growth", unit: "%", state: "21.3%" },
  density: { label: "Density", ask: "most crowded", unit: " per sq km", state: "200 per sq km" },
  sex: { label: "Sex ratio", ask: "most women per 1,000 men", unit: "", state: "928" },
  literacy: { label: "Literacy", ask: "highest literacy", unit: "%", state: "66.1%" },
  st: { label: "Tribes", ask: "highest tribal share", unit: "%", state: "13.5%" },
};
export const MEASURE_IDS = Object.keys(MEASURES) as Measure[];
export const show = (p: People, m: Measure) => {
  const v = p[m];
  return `${m === "people" || m === "growth" || m === "literacy" || m === "st" ? v.toFixed(1) : v}${MEASURES[m].unit}`;
};
/** Highest first. */
export const ranked = (m: Measure) => [...PEOPLE].sort((a, b) => b[m] - a[m]);
/** Place from the top; districts with the same shown value share a place. */
export const placeOf = (p: People, m: Measure) => PEOPLE.filter((x) => x[m] > p[m]).length + 1;

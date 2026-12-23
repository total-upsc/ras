import type { DiagramProps } from "./Frame";
import TimelineGame from "./TimelineGame";

const LAKES = [
  { name: "Anasagar", year: 1137, by: "Arnoraj Chauhan" },
  { name: "Pichola", year: 1388, by: "a Banjara, Rana Lakha's time" },
  { name: "Udaisagar", year: 1564, by: "Udai Singh" },
  { name: "Mansagar", year: 1610, by: "Man Singh I" },
  { name: "Rajsamand", year: 1676, by: "Raj Singh" },
  { name: "Fateh Sagar", year: 1688, by: "Jai Singh" },
  { name: "Jaisamand", year: 1691, by: "Jai Singh" },
  { name: "Kaylana", year: 1872, by: "Sir Pratap Singh" },
  { name: "Foy Sagar", year: 1892, by: "Engineer Foy" },
];

/** Put the lakes in order of age. */
export default function LakeTimeline(_: DiagramProps) {
  return (
    <TimelineGame
      title="Oldest lake first"
      items={LAKES}
      span={[1100, 1930]}
      ticks={[1200, 1400, 1600, 1800]}
      thing="lake"
      hint="Years show when the lake was finished."
    />
  );
}

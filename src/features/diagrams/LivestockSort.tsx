import type { DiagramProps } from "./Frame";
import SortGame, { card as c, type SortSet } from "./SortGame";

const SETS: Record<string, SortSet> = {
  breed: {
    label: "Breeds",
    bins: ["Cow or bull", "Buffalo", "Sheep", "Goat", "Camel"],
    cards: [
      c("Rathi", "Cow or bull", "Milk, Bikaner."),
      c("Nagauri", "Cow or bull", "Fast bull."),
      c("Kankrej", "Cow or bull", "Milk and work."),
      c("Murrah", "Buffalo", "The usual trap."),
      c("Bhadawari", "Buffalo", "East side."),
      c("Chokla", "Sheep", "Finest wool."),
      c("Sonadi", "Sheep", "Long ears."),
      c("Malpura", "Sheep", "Tonk."),
      c("Jakhrana", "Goat", "Milk, Alwar. RAS 2013."),
      c("Barbari", "Goat", "Bharatpur, Dholpur."),
      c("Nachna", "Camel", "Race and beauty."),
      c("Gomath", "Camel", "Riding."),
    ],
  },
  mix: {
    label: "Place in India",
    bins: ["First", "Second", "Third", "Lower"],
    cards: [
      c("Guar", "First", "88.8%."),
      c("Mustard", "First", "43.4%."),
      c("Goat", "First", "208 lakh."),
      c("Camel", "First", "84.4%."),
      c("Wool", "First", "47.9%."),
      c("Milk", "Second", "After Uttar Pradesh."),
      c("Groundnut", "Second", "After Gujarat."),
      c("Buffalo", "Second", "137 lakh."),
      c("Gram", "Third", "G of G-P-S."),
      c("Soybean", "Third", "S of G-P-S."),
      c("Sheep", "Lower", "Fourth, but first in wool."),
      c("Cattle", "Lower", "Sixth."),
    ],
  },
};
const PAIR: Record<string, string[]> = { breed: ["breed", "mix"], mix: ["mix", "breed"] };

/** Breeds by animal, and Rajasthan's place in India. */
export default function LivestockSort({ props }: DiagramProps) {
  const first = (props?.set as string) ?? "breed";
  return <SortGame title="Sort the cards" sets={Object.fromEntries(PAIR[first]!.map((k) => [k, SETS[k]!]))} first={first} />;
}

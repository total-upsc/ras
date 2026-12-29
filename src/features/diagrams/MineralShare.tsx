import type { DiagramProps } from "./Frame";
import ShareGuess, { type Share } from "./ShareGuess";

// Rajasthan's share of India's resources in the ground, Indian Bureau of Mines, 1 April 2020
const SHARES: Share[] = [
  ["Potash", 94, "Almost all of it, but no mining yet."],
  ["Lead-zinc", 89, "Rampura-Agucha, Rajpura-Dariba, Zawar."],
  ["Wollastonite", 88, "Belka Pahar, Sirohi."],
  ["Gypsum", 82, "Bikaner and Nagaur."],
  ["Marble", 63, "Rajsamand and Makrana."],
  ["Copper ore", 54, "Largest store, but MP gives more output."],
  ["Rock phosphate", 31, "Jhamar Kotra. Other states have more."],
  ["Tungsten", 27, "Degana and Balda, both closed."],
];

/** Guess the share first, then see it. */
export default function MineralShare(_: DiagramProps) {
  return <ShareGuess title="Guess Rajasthan's share" shares={SHARES} about="Share of India's resources, 2020." />;
}

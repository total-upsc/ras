import type { DiagramProps } from "./Frame";
import ShareGuess, { type Share } from "./ShareGuess";

// Rajasthan's share of India: crops 2023-24 (Economic Review 2025-26), camel and goat 2019, wool and milk 2024-25
const SHARES: Share[] = [
  ["Guar", 89, "First. The gum goes to oil drilling."],
  ["Camel", 84, "First, but the number is falling fast."],
  ["Wool", 48, "First. Almost half of India."],
  ["Mustard", 43, "First. Yellow fields in winter."],
  ["Bajra", 41, "First. It was 38.98% in 2021-22."],
  ["Groundnut", 20, "Second. Gujarat is first."],
  ["Gram", 17, "Third."],
  ["Milk", 15, "Second. Uttar Pradesh is first."],
  ["Goat", 14, "First, with a small share: many states keep goats."],
];

/** Crops and animals: guess the share of India, then see it. */
export default function CropShare(_: DiagramProps) {
  return <ShareGuess title="Guess Rajasthan's share" shares={SHARES} about="Share of India, latest years." />;
}

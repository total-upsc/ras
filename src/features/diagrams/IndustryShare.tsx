import type { DiagramProps } from "./Frame";
import ShareGuess, { type Share } from "./ShareGuess";

// Economic Review 2025-26: industry in 2025-26, exports in 2024-25
const SHARES: Share[] = [
  ["Industry in the economy", 27, "26.55%. Services are larger."],
  ["Factories in industry", 41, "Manufacturing, the largest part."],
  ["Building in industry", 35, "Construction, second."],
  ["Mining in industry", 12, "The only part that fell."],
  ["Engineering in exports", 20, "First."],
  ["Gems in exports", 18, "Second, from Jaipur."],
  ["Textiles in exports", 10, "Third."],
  ["Handicrafts in exports", 9, "Fourth."],
];

/** Shares inside the economy, industry and exports. */
export default function IndustryShare(_: DiagramProps) {
  return <ShareGuess title="Guess the share" shares={SHARES} about="Industry 2025-26, exports 2024-25." />;
}

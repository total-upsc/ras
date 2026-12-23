import type { Subject } from "@/domain/types";
import { ch01 } from "./ch01-figures";
import { PAPERS } from "./ch01-figures/questions";

// Add the next reasoning chapter here.
export const reasoning: Subject = {
  id: "reasoning",
  title: "Reasoning",
  short: "Reasoning",
  chapters: [ch01],
  mocks: PAPERS,
};

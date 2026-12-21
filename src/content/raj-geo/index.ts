import type { Subject } from "@/domain/types";
import { ch01 } from "./ch01-origin";

// Add the next chapter here (folder ch02-..., same shape as ch01-origin).
export const rajGeo: Subject = {
  id: "raj-geo",
  title: "Rajasthan Geography",
  short: "Raj Geo",
  chapters: [ch01],
};

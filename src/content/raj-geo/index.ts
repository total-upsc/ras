import type { Subject } from "@/domain/types";
import { ch01 } from "./ch01-origin";
import { ch02 } from "./ch02-location";
import { ch03 } from "./ch03-desert";
import { ch04 } from "./ch04-aravalli";
import { ch05 } from "./ch05-climate";
import { ch07 } from "./ch07-drainage";
import { ch08 } from "./ch08-lakes";
import { ch09 } from "./ch09-irrigation";
import { ch10 } from "./ch10-soils";

// Add the next chapter here (folder ch02-..., same shape as ch01-origin).
export const rajGeo: Subject = {
  id: "raj-geo",
  title: "Rajasthan Geography",
  short: "Raj Geo",
  chapters: [ch01, ch02, ch03, ch04, ch05, ch07, ch08, ch09, ch10],
};

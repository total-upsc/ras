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
import { ch11 } from "./ch11-minerals";

// Add the next chapter here (folder ch02-..., same shape as ch01-origin).
export const rajGeo: Subject = {
  id: "raj-geo",
  title: "Rajasthan Geography",
  short: "Raj Geo",
  chapters: [ch01, ch02, ch03, ch04, ch05, ch07, ch08, ch09, ch10, ch11],
  mocks: [
    {
      id: "rg11-m1",
      title: "Minerals mock",
      note: "15 themes from real RAS papers, 2013 to 2026",
      questionIds: [
        "rg11-q006",
        "rg11-q010",
        "rg11-q014",
        "rg11-q017",
        "rg11-q020",
        "rg11-q024",
        "rg11-q033",
        "rg11-q038",
        "rg11-q039",
        "rg11-q043",
        "rg11-q045",
        "rg11-q046",
        "rg11-q050",
        "rg11-q056",
        "rg11-q058",
        "rg11-q059",
        "rg11-q067",
        "rg11-q068",
        "rg11-q069",
        "rg11-q071",
      ],
    },
  ],
};

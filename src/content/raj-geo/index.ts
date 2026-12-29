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
import { ch12 } from "./ch12-vegetation";
import { ch13 } from "./ch13-wildlife";
import { ch14 } from "./ch14-agriculture";

// Add the next chapter here (folder ch02-..., same shape as ch01-origin).
export const rajGeo: Subject = {
  id: "raj-geo",
  title: "Rajasthan Geography",
  short: "Raj Geo",
  chapters: [ch01, ch02, ch03, ch04, ch05, ch07, ch08, ch09, ch10, ch11, ch12, ch13, ch14],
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
    {
      id: "rg12-m1",
      title: "Vegetation mock",
      note: "20 questions, some on themes from real RAS papers",
      questionIds: [
        "rg12-q001",
        "rg12-q003",
        "rg12-q004",
        "rg12-q006",
        "rg12-q010",
        "rg12-q011",
        "rg12-q015",
        "rg12-q019",
        "rg12-q023",
        "rg12-q025",
        "rg12-q028",
        "rg12-q029",
        "rg12-q033",
        "rg12-q038",
        "rg12-q041",
        "rg12-q047",
        "rg12-q054",
        "rg12-q056",
        "rg12-q059",
        "rg12-q063",
      ],
    },
    {
      id: "rg13-m1",
      title: "Wildlife mock",
      note: "20 questions, 6 on themes from real RAS papers",
      questionIds: [
        "rg13-q002",
        "rg13-q003",
        "rg13-q005",
        "rg13-q009",
        "rg13-q012",
        "rg13-q014",
        "rg13-q018",
        "rg13-q019",
        "rg13-q021",
        "rg13-q025",
        "rg13-q033",
        "rg13-q034",
        "rg13-q038",
        "rg13-q043",
        "rg13-q044",
        "rg13-q046",
        "rg13-q049",
        "rg13-q055",
        "rg13-q063",
        "rg13-q068",
      ],
    },
    {
      id: "rg14-m1",
      title: "Agriculture mock",
      note: "20 questions, 8 on themes from real RAS papers",
      questionIds: [
        "rg14-q001",
        "rg14-q003",
        "rg14-q006",
        "rg14-q007",
        "rg14-q009",
        "rg14-q012",
        "rg14-q014",
        "rg14-q016",
        "rg14-q020",
        "rg14-q026",
        "rg14-q030",
        "rg14-q034",
        "rg14-q037",
        "rg14-q039",
        "rg14-q042",
        "rg14-q046",
        "rg14-q048",
        "rg14-q051",
        "rg14-q055",
        "rg14-q064",
      ],
    },
  ],
};

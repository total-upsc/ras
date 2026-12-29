// Core content and progress types. Everything a chapter needs is plain data,
// so a new chapter is a new folder under src/content plus one registry line.

/* ------------------------------------------------------------------ content */

export interface Subject {
  id: string; // "raj-geo"
  title: string; // "Rajasthan Geography"
  short: string; // "Raj Geo"
  chapters: Chapter[];
  /** ready-made papers, one tap to start */
  mocks?: { id: string; title: string; note: string; questionIds: string[] }[];
}

export interface Chapter {
  id: string; // "raj-geo/ch01" — globally unique, used in saved results
  number: number;
  title: string;
  /** one-line hook shown on the chapter card */
  summary: string;
  lectures?: string; // "F6 Lec 2"
  sections: Section[];
  flashcards: Flashcard[];
  questions: Question[];
  /** concept id -> readable name, used by results ("weak areas") */
  concepts: Record<string, string>;
}

export interface Section {
  id: string; // unique inside the chapter
  title: string;
  blocks: Block[];
}

export type Block =
  | { type: "text"; text: string }
  | { type: "points"; title?: string; items: string[] }
  | { type: "callout"; tone: "key" | "trap" | "fix" | "update"; title: string; text: string }
  | { type: "mnemonic"; title: string; text: string; expand: string[] }
  | { type: "table"; title?: string; head: string[]; rows: string[][] }
  | { type: "diagram"; diagram: DiagramId; caption?: string; props?: Record<string, unknown> };

/** Every interactive diagram has an id; see src/features/diagrams/registry.ts */
export type DiagramId =
  | "earth-share"
  | "drift"
  | "geosyncline"
  | "gt-map"
  | "age-ladder"
  | "profile"
  | "volcano"
  | "saraswati"
  | "inland-river"
  | "extent-map"
  | "globe-lines"
  | "orbit"
  | "time-calc"
  | "area-compare"
  | "district-shapes"
  | "border-map"
  | "divisions-map"
  | "relief-profile"
  | "dune-types"
  | "desert-section"
  | "desert-places"
  | "aravalli-map"
  | "peak-chart"
  | "fold-wear"
  | "magma-forms"
  | "plains-map"
  | "gully"
  | "hadoti-map"
  | "climate-lab"
  | "el-nino"
  | "climate-zones"
  | "code-decoder"
  | "season-wheel"
  | "sun-path"
  | "hot-winds"
  | "monsoon-map"
  | "rain-map"
  | "river-map"
  | "river-journey"
  | "rain-drop"
  | "drainage-patterns"
  | "dam-map"
  | "river-rank"
  | "tributary-sort"
  | "chambal-dams"
  | "lake-map"
  | "salt-lake"
  | "lake-view"
  | "lake-sort"
  | "lake-timeline"
  | "canal-map"
  | "project-map"
  | "project-sort"
  | "irrigation-share"
  | "lift-lab"
  | "water-log"
  | "water-store"
  | "water-level"
  | "water-timeline"
  | "soil-map"
  | "soil-mix"
  | "soil-profile"
  | "soil-water"
  | "salt-rise"
  | "soil-erosion"
  | "ph-scale"
  | "soil-sort"
  | "mineral-map"
  | "mineral-sort"
  | "ore-birth"
  | "marble-slabs"
  | "mineral-share"
  | "oil-trap"
  | "coal-ladder"
  | "mineral-timeline"
  | "forest-map"
  | "green-map"
  | "forest-sort"
  | "forest-timeline"
  | "rain-forest"
  | "forest-grid"
  | "canopy-lab"
  | "khejri-parts"
  | "wildlife-map"
  | "wildlife-sort"
  | "wildlife-timeline"
  | "protect-ladder"
  | "reserve-rings"
  | "sariska-story"
  | "wire-lab"
  | "mascot-map"
  | "farm-year"
  | "crop-sort"
  | "crop-share"
  | "agri-zones"
  | "crop-map"
  | "hill-farm"
  | "agri-map"
  | "herd-lab"
  | "livestock-sort"
  | "farm-pairs"
  | "crop-needs"
  | "crop-podium"
  | "farm-timeline"
  | "geo-order"
  | "geo-pairs"
  | "border-sort"
  | "border-walk"
  | "location-timeline"
  | "desert-sort"
  | "dune-lab"
  | "people-map"
  | "rank-ladder"
  | "hundred-people"
  | "tribe-map"
  | "tribe-sort"
  | "industry-share"
  | "weight-lab"
  | "factory-map"
  | "factory-sort"
  | "industry-timeline"
  | "industry-pairs"
  | "size-lab"
  | "decade-growth"
  | "energy-map"
  | "energy-sort"
  | "energy-pairs"
  | "energy-timeline"
  | "power-day"
  | "big-or-small"
  | "tour-map"
  | "tour-sort"
  | "tour-pairs"
  | "tour-timeline"
  | "count-figure"
  | "figure-picture"
  | "pattern-lab"
  | "grid-lab"
  | "count-game";

export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

/* ---------------------------------------------------------------- questions */

/** The shape of the question, as RPSC frames it. */
export type QuestionKind =
  | "direct" // plain fact
  | "statements" // "Which of the statements is/are correct?"
  | "how-many" // "How many of the above are correct?"
  | "assertion" // Assertion (A) and Reason (R)
  | "match" // List-I / List-II
  | "order" // chronological / spatial sequence
  | "not" // "Which is NOT / incorrectly matched?"
  | "odd" // odd one out
  | "figure" // count the shapes in the picture
  | "map" // direction / location thinking
  | "applied"; // indirect: apply the idea to a new situation

/** The kind of thinking the question checks. Results are broken down by this. */
export type Skill = "recall" | "concept" | "elimination" | "spatial" | "chronology" | "indirect";

export interface Question {
  id: string; // "rg1-q001" — never reuse an id, results point at it
  kind: QuestionKind;
  skill: Skill;
  difficulty: 1 | 2 | 3;
  /** concept id (keys of Chapter.concepts) */
  concept: string;
  stem: string;
  /** picture printed with the question (it must not show the answer) */
  picture?: { diagram: DiagramId; props?: Record<string, unknown> };
  /** numbered statements, list pairs or items shown under the stem */
  statements?: string[];
  list?: { left: string[]; right: string[]; leftTitle?: string; rightTitle?: string };
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  /** why the right option is right */
  explanation: string;
  /** one note per option: why it is right or wrong */
  optionNotes: [string, string, string, string];
  /** picture shown with the explanation */
  figure?: { diagram: DiagramId; props?: Record<string, unknown>; caption?: string };
  /** "pyq" only when the theme is known to come from a past RAS Prelims paper */
  source?: "pyq-theme" | "concept";
}

/* -------------------------------------------------------------------- saved */

export type Choice = 0 | 1 | 2 | 3 | null; // null = left / option E

export interface Response {
  questionId: string;
  chosen: Choice;
  /** answer key at the time of the attempt, so old results stay correct if a question is edited */
  answer: 0 | 1 | 2 | 3;
  timeMs: number;
}

export interface Attempt {
  id: string; // random, unique across devices
  chapterIds: string[];
  title: string;
  mode: "exam" | "practice";
  startedAt: string; // ISO
  finishedAt: string; // ISO
  device: string;
  responses: Response[];
}

export interface Progress {
  /** sectionKey ("raj-geo/ch01#pangaea") -> ISO time learned (null = un-marked) */
  sections: Record<string, { done: boolean; at: string }>;
  /** flashcard key -> Leitner box 0..4 */
  cards: Record<string, { box: number; at: string }>;
}

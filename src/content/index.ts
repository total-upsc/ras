import type { Chapter, Question, Subject } from "@/domain/types";
import { rajGeo } from "./raj-geo";
import { reasoning } from "./reasoning";

/** Every subject in the app. Add new subjects here. */
export const SUBJECTS: Subject[] = [rajGeo, reasoning];

export const ALL_CHAPTERS: Chapter[] = SUBJECTS.flatMap((s) => s.chapters);

export const chapterById = (id: string) => ALL_CHAPTERS.find((c) => c.id === id);

export const subjectOf = (chapterId: string) => SUBJECTS.find((s) => s.chapters.some((c) => c.id === chapterId));

/** question id -> question, across all chapters (results look questions up here) */
export const QUESTIONS: Map<string, Question> = new Map(ALL_CHAPTERS.flatMap((c) => c.questions.map((q) => [q.id, q] as const)));

/** question id -> its chapter */
export const CHAPTER_OF_QUESTION: Map<string, Chapter> = new Map(ALL_CHAPTERS.flatMap((c) => c.questions.map((q) => [q.id, c] as const)));

/** URL-safe slug for a chapter id ("raj-geo/ch01" -> "raj-geo~ch01") */
export const slug = (chapterId: string) => chapterId.replace("/", "~");
export const unslug = (s: string) => s.replace("~", "/");

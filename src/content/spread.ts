import type { Question } from "@/domain/types";

/**
 * Moves each right answer to a different letter so a test cannot be passed by
 * guessing "A". Questions are written with any answer position; option texts and
 * their notes move together. Lists in `fixed` (Assertion-Reason, "Only one/two...")
 * keep their standard order. Results stay correct because each attempt stores its
 * own answer key.
 */
export function spreadAnswers(qs: Question[], fixed: Question["options"][] = []): Question[] {
  return qs.map((q, i) => {
    if (fixed.includes(q.options)) return q;
    const k = (i * 3 + 1) % 4;
    const options = [...q.options] as Question["options"];
    const optionNotes = [...q.optionNotes] as Question["optionNotes"];
    q.options.forEach((o, j) => {
      options[(j + k) % 4] = o;
      optionNotes[(j + k) % 4] = q.optionNotes[j]!;
    });
    return { ...q, options, optionNotes, answer: ((q.answer + k) % 4) as Question["answer"] };
  });
}

import type { Character } from './data';

export type QuizItem = { say?: string; prompt?: string; answer: string; options: string[]; show: string };

/** Three question types (AGENT.md §7). Options are the answer plus up to 3 distinct others. */
export function lessonQuiz(lesson: Character[], all: Character[]): QuizItem[] {
  const options = (answer: string, pool: string[], i: number) => {
    const others = [...new Set(pool)].filter((x) => x !== answer);
    const picked = others.slice(i % Math.max(1, others.length)).concat(others).slice(0, Math.min(3, others.length));
    return [...picked, answer].sort();
  };
  return lesson.flatMap((c, i) => {
    const pinyin = c.readings[0];
    const show = [c.char, pinyin, c.english].filter(Boolean).join(' · ');
    // Characters that sound the same cannot be told apart by ear.
    const heard = all.filter((o) => o.char === c.char || !o.readings.includes(pinyin)).map((o) => o.char);
    const items: QuizItem[] = [
      [
        { say: c.char, prompt: 'Which character did you hear?', answer: c.char, options: options(c.char, heard, i), show },
        { prompt: `How do you read ${c.char}?`, answer: pinyin, options: options(pinyin, all.filter((o) => o.char !== c.char).map((o) => o.readings[0]), i), show },
        { prompt: `What does ${c.char} mean?`, answer: c.english ?? '', options: options(c.english ?? '', all.flatMap((o) => o.english ?? []), i), show },
      ][i % 3],
    ];
    return items.filter((q) => q.answer && q.options.length > 1);
  });
}

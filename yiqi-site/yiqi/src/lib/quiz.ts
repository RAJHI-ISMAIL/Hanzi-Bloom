import type { Character } from './data';

export type QuizItem = {
  say?: string;
  prompt?: string;
  focus?: string;
  answer: string;
  options: string[];
  show: string;
};

function pickOptions(answer: string, pool: string[], i: number): string[] {
  const others = [...new Set(pool)].filter((x) => x && x !== answer);
  const picked = others.slice(i % Math.max(1, others.length)).concat(others).slice(0, Math.min(3, others.length));
  return [...picked, answer].sort();
}

/** Four question types including Character -> Meaning and Meaning -> Character (reverse). */
export function lessonQuiz(lesson: Character[], all: Character[]): QuizItem[] {
  return lesson.flatMap((c, i) => {
    const pinyin = c.readings[0];
    const eng = c.english ?? '';
    const show = [c.char, pinyin, eng].filter(Boolean).join(' · ');
    const heard = all.filter((o) => o.char === c.char || !o.readings.includes(pinyin)).map((o) => o.char);
    const sameMeaningChars = all.filter((o) => o.char !== c.char && o.english !== eng).map((o) => o.char);

    const items: QuizItem[] = [
      [
        { prompt: 'What does this character mean?', focus: c.char, answer: eng, options: pickOptions(eng, all.flatMap((o) => o.english ?? []), i), show },
        { prompt: `Which character means "${eng}"?`, answer: c.char, options: pickOptions(c.char, sameMeaningChars, i), show },
        { say: c.char, prompt: 'Which character did you hear?', answer: c.char, options: pickOptions(c.char, heard, i), show },
        { prompt: 'How do you read this character?', focus: c.char, answer: pinyin, options: pickOptions(pinyin, all.filter((o) => o.char !== c.char).map((o) => o.readings[0]), i), show },
      ][i % 4],
    ];
    return items.filter((q) => q.answer && q.options.length > 1);
  });
}

/** Mixed Character <-> Meaning quiz for the HSK 1 dashboard. */
export function characterMemoryQuiz(all: Character[], count = 12): QuizItem[] {
  const pool = all.filter((c) => c.english);
  const step = Math.max(1, Math.floor(pool.length / count));
  const picked = pool.filter((_, idx) => idx % step === 0).slice(0, count);
  return picked.map((c, i) => {
    const eng = c.english!;
    const show = `${c.char} · ${c.readings[0]} · ${eng}`;
    if (i % 2 === 0) {
      return {
        say: c.char,
        prompt: 'What does this character mean?',
        focus: c.char,
        answer: eng,
        options: pickOptions(eng, pool.map((o) => o.english!), i * 3),
        show,
      };
    }
    const diffChars = pool.filter((o) => o.english !== eng).map((o) => o.char);
    return {
      prompt: `Which character means "${eng}"?`,
      answer: c.char,
      options: pickOptions(c.char, diffChars, i * 5),
      show,
    };
  });
}

export type PhraseEntry = { zh: string; pinyin: string; english: string };

/** Mixed Phrase <-> Meaning quiz with audio. */
export function phraseQuiz(items: PhraseEntry[], count = 10): QuizItem[] {
  const step = Math.max(1, Math.floor(items.length / count));
  const picked = items.filter((_, idx) => idx % step === 0).slice(0, count);
  return picked.map((p, i) => {
    const show = `${p.zh} · ${p.pinyin} · ${p.english}`;
    if (i % 2 === 0) {
      return {
        say: p.zh,
        prompt: 'What does this phrase mean?',
        focus: p.zh,
        answer: p.english,
        options: pickOptions(p.english, items.map((o) => o.english), i * 3),
        show,
      };
    }
    return {
      say: p.zh,
      prompt: `Which phrase means "${p.english}"?`,
      answer: p.zh,
      options: pickOptions(p.zh, items.map((o) => o.zh), i * 5),
      show,
    };
  });
}

export type NumberEntry = { num: number; zh: string; pinyin: string };

/** Mixed Chinese Number <-> Digit quiz (1–100) with audio. */
export function numberQuiz(items: NumberEntry[], count = 10): QuizItem[] {
  const step = Math.max(1, Math.floor(items.length / count));
  const picked = items.filter((_, idx) => idx % step === 0).slice(0, count);
  return picked.map((n, i) => {
    const numStr = String(n.num);
    const show = `${n.zh} · ${n.pinyin} · ${numStr}`;
    if (i % 2 === 0) {
      return {
        say: n.zh,
        prompt: 'Which number is this?',
        focus: n.zh,
        answer: numStr,
        options: pickOptions(numStr, items.map((o) => String(o.num)), i * 3),
        show,
      };
    }
    return {
      say: n.zh,
      prompt: `How do you write ${numStr} in Chinese?`,
      answer: n.zh,
      options: pickOptions(n.zh, items.map((o) => o.zh), i * 5),
      show,
    };
  });
}

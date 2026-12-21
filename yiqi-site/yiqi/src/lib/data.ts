import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { split, type Syllable } from './pinyin';
import real from '../data/hsk1.json';
import preview from '../data/preview.json';

type Source = { char: string; readings: string[]; english: string | null; lesson: number | null; notes?: string };
export type Stroke = { strokes: string[]; medians: number[][][] };
export type Character = Source & { syllables: Syllable[]; data: Stroke; strokes: number };

const require = createRequire(import.meta.url);
// HSK_DATA lets tests build against a fixture file.
const override = process.env.HSK_DATA ? JSON.parse(readFileSync(process.env.HSK_DATA, 'utf8')) : null;
const source: Source[] = override?.characters ?? (real.characters.length ? real.characters : preview.characters);

/** True until the real vocabulary has been imported. */
export const isPreview = !override && !real.characters.length;

export const characters: Character[] = source.map((c) => {
  const data: Stroke = JSON.parse(readFileSync(require.resolve(`hanzi-writer-data/${c.char}.json`), 'utf8'));
  return { ...c, syllables: c.readings.map(split), data, strokes: data.strokes.length };
});

export const lessons = Array.from({ length: 15 }, (_, i) => ({ n: i + 1, characters: characters.filter((c) => c.lesson === i + 1) }));

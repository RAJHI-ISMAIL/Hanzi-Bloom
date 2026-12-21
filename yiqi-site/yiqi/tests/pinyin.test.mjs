import { test } from 'node:test';
import assert from 'node:assert/strict';
import { split } from '../src/lib/pinyin.ts';

const cases = { 'nǐ': ['n', 'i', 3], 'ài': ['', 'ai', 4], 'ma': ['', 'a', 0] };
Object.assign(cases, {
  ma: ['m', 'a', 0], 'zhōng': ['zh', 'ong', 1], 'qù': ['q', 'ü', 4], 'nǚ': ['n', 'ü', 3], 'xué': ['x', 'üe', 2],
  'jiǔ': ['j', 'iu', 3], 'yī': ['y', 'i', 1], 'yǒu': ['y', 'iu', 3], 'yuè': ['y', 'üe', 4], 'wǒ': ['w', 'uo', 3],
  'wèi': ['w', 'ui', 4], 'duì': ['d', 'ui', 4], 'ér': ['', 'er', 2], 'shì': ['sh', 'i', 4], 'ān': ['', 'an', 1],
});
test('splits syllables', () => {
  for (const [p, [i, f, t]] of Object.entries(cases)) {
    const s = split(p);
    assert.deepEqual([s.initial, s.final, s.tone], [i, f, t], p);
  }
});
test('rejects what it cannot split', () => assert.throws(() => split('xyz')));

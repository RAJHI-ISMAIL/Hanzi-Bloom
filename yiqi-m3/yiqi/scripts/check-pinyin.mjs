// Sanity checks for src/data/pinyin.json.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const d = JSON.parse(readFileSync('src/data/pinyin.json', 'utf8'));
const initials = d.initials.flatMap((g) => g.items);
assert.equal(initials.length, 23, '21 initials + 2 glides');
assert.equal(new Set(initials.map((i) => i.sound)).size, 23, 'no duplicate initials');
for (const { sound, example } of initials) if (example) assert.ok(example.pinyin.startsWith(sound), `${sound}: ${example.pinyin}`);
assert.equal(d.tones.length, 5);
assert.equal(d.steps.length, 8);
const missing = (groups) => groups.flatMap((g) => g.items).filter((i) => !i.example?.zh).map((i) => i.sound);
console.log('pinyin.json ok');
console.log('TODO initials without an example:', missing(d.initials).join(' '));
console.log('TODO finals without an example character:', missing(d.finals).join(' '));

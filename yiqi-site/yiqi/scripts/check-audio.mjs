// Fails if any HSK 1 character or pinyin.json example is missing its MP3 in public/audio/zh/.
import { readFileSync, existsSync, statSync } from 'node:fs';

const keyFor = (s) => Array.from(s).map((c) => c.codePointAt(0).toString(16)).join('-');
const missing = [];

const hsk1 = JSON.parse(readFileSync('src/data/hsk1.json', 'utf8'));
for (const c of hsk1.characters) {
  const file = `public/audio/zh/${keyFor(c.char)}.mp3`;
  if (!existsSync(file) || statSync(file).size === 0) missing.push(`${c.char} (${file})`);
}

const pinyin = JSON.parse(readFileSync('src/data/pinyin.json', 'utf8'));
const walk = (obj) => {
  if (Array.isArray(obj)) obj.forEach(walk);
  else if (obj && typeof obj === 'object') {
    if (typeof obj.zh === 'string' && obj.zh.trim()) {
      const file = `public/audio/zh/${keyFor(obj.zh.trim())}.mp3`;
      if (!existsSync(file) || statSync(file).size === 0) missing.push(`${obj.zh} (${file})`);
    }
    Object.values(obj).forEach(walk);
  }
};
walk(pinyin);
const phrases = JSON.parse(readFileSync('src/data/phrases.json', 'utf8'));
walk(phrases);

if (missing.length) {
  console.error('Missing audio files:', missing.join(', '));
  process.exit(1);
}
console.log(`audio ok (${hsk1.characters.length} HSK1 chars + pinyin examples verified)`);

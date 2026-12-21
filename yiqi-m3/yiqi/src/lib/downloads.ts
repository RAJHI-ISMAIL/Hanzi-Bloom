import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const files = [
  { file: 'HSK1_Writing_Practice_Strokes.pdf', title: 'Writing practice with strokes', description: 'Pinyin, English, stroke count and stroke order.' },
  { file: 'HSK1_Writing_Practice_English.pdf', title: 'Writing practice, English', description: 'Pinyin and English only.' },
];

const MB = 1024 * 1024;

/** Checked at build time, so a missing PDF never produces a broken link. */
export const downloads = files.map((f) => {
  const path = join(process.cwd(), 'public/downloads', f.file);
  const available = existsSync(path);
  return { ...f, available, href: `/downloads/${f.file}`, size: available ? `${(statSync(path).size / MB).toFixed(1)} MB` : null };
});

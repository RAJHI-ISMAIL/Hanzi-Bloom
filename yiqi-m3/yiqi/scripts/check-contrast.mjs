// Fails if a text/background token pair drops below WCAG AA (4.5:1).
import { readFileSync } from 'node:fs';
const css = readFileSync('src/styles/tokens.css', 'utf8');
const t = Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [m[1], m[2]]));
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(t[a]), lum(t[b])].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const pairs = [['ink', 'paper'], ['ink', 'sky'], ['ink-soft', 'paper'], ['ink-soft', 'sky'], ['ink-muted', 'paper'], ['ink-muted', 'card'],
  ['on-seal', 'seal'], ['seal', 'paper'], ['seal', 'card'], ['seal-dark', 'sky'], ['locked-text', 'locked-bg']];
let failed = false;
for (const [fg, bg] of pairs) {
  const r = ratio(fg, bg);
  console.log(`${r >= 4.5 ? 'ok  ' : 'FAIL'} ${fg} on ${bg}: ${r.toFixed(2)}`);
  failed ||= r < 4.5;
}
console.log(`info locked-ink on locked-bg (icon only): ${ratio('locked-ink', 'locked-bg').toFixed(2)}`);
process.exit(failed ? 1 : 0);

export type Syllable = { pinyin: string; numbered: string; initial: string; final: string; tone: 0 | 1 | 2 | 3 | 4 };

const MARKS: Record<string, [string, number]> = {};
for (const [base, marked] of Object.entries({ a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' }))
  [...marked].forEach((m, i) => (MARKS[m] = [base, i + 1]));

const INITIALS = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w'];
const FINALS = new Set('a o e i u ü ai ei ao ou an en ang eng ong ia ie iao iu ian in iang ing iong ua uo uai ui uan un uang ueng üe üan ün er'.split(' '));
const Y: Record<string, string> = { i: 'i', a: 'ia', e: 'ie', ao: 'iao', ou: 'iu', an: 'ian', in: 'in', ang: 'iang', ing: 'ing', ong: 'iong', u: 'ü', ue: 'üe', uan: 'üan', un: 'ün' };
const W: Record<string, string> = { u: 'u', a: 'ua', o: 'uo', ai: 'uai', ei: 'ui', an: 'uan', en: 'un', ang: 'uang', eng: 'ueng' };

/** Splits one toned syllable into initial, final and tone. Throws if it cannot. */
export function split(pinyin: string): Syllable {
  let tone = 0;
  const plain = [...pinyin.normalize('NFC').toLowerCase()]
    .map((c) => (MARKS[c] ? ((tone = MARKS[c][1]), MARKS[c][0]) : c))
    .join('');
  const initial = INITIALS.find((i) => plain.startsWith(i)) ?? '';
  let final: string | undefined = plain.slice(initial.length);
  if (initial === 'y') final = Y[final] ?? (final === 'o' ? 'o' : undefined);
  else if (initial === 'w') final = W[final] ?? (final === 'o' ? 'o' : undefined);
  else if ('jqx'.includes(initial) && initial && final.startsWith('u') && final !== 'ui') final = 'ü' + final.slice(1);
  // "iu" after j/q/x is a real final, not ü.
  if (!final || !FINALS.has(final)) throw new Error(`Cannot split pinyin "${pinyin}"`);
  return { pinyin, numbered: plain + tone, initial, final, tone: tone as Syllable['tone'] };
}

export const toneName = (t: number) => ['neutral tone', 'first tone', 'second tone', 'third tone', 'fourth tone'][t];

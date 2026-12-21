# AGENT.md — 一起加油 Chinese Learning Website (HSK 1 first)

This file is the single source of truth for any AI coding agent working on this project.
Read it fully before writing code. Read `DESIGN.md` before touching any UI.

---

## 1. Project goal

Build a free, static, mobile-first website that teaches Chinese from zero, starting with
**HSK 1** (New HSK Course 1, 15 lessons, 248 distinct characters). It is based on the
author's PDF workbook (`HSK1_Writing_Practice_Strokes.pdf`) and must feel like that workbook:
same colors, same calm cherry-blossom / red-seal look.

The learner must be able to:

1. **Hear** every syllable, word and character (audio).
2. **See how it is spelled** in pinyin: initial + final + tone, for every vocabulary item.
3. **Learn the basics first**: initials, finals, tones, spelling rules, and the confusing pairs
   (z / zh / j, c / ch / q, s / sh / x, r, b / p, d / t, g / k).
4. **Learn characters**: meaning, stroke count, animated stroke order, practice.
5. **Download the PDF workbook** from an obvious button.

Only HSK 1 is open. HSK 2–6 are visible but **locked** ("Coming soon").

## 2. Scope

### In scope (v1)
- Home / course map (HSK 1 open, HSK 2–6 locked)
- **Start Here: Pinyin & Tones** module (see section 6)
- **HSK 1 lessons 1–15** (vocabulary, audio, pinyin breakdown, stroke order, practice, quiz)
- **Character index** (all 248 characters, searchable)
- **Download page + persistent download button** (see section 8)
- Local progress (browser storage only)
- English UI. Architecture must be i18n- and RTL-ready (Arabic is a likely second UI language).

### Out of scope (v1)
- User accounts, payments, backend, comments
- HSK 2–6 content (only the locked cards)
- Speech recognition / pronunciation scoring
- Native apps

## 3. Content source of truth

| Content | Source |
|---|---|
| Characters per lesson, pinyin, English meaning | `data/vocab.source.py` (a copy of `data.py` used to build the PDF) |
| Stroke paths and stroke count | npm package `hanzi-writer-data` (Make Me a Hanzi data) |
| Workbook PDFs | `/public/downloads/` |

**Rules**
- Convert `data.py` into `src/data/hsk1.json` with a one-time script. Do not retype vocabulary by hand.
- Corrections already applied and must be kept: 兴 = **xìng** in 高兴 (Lesson 2) and **xīng** in 大兴 (Lesson 15);
  只 = **zhī**; 好 in 好吃 / 好看 = **hǎo**. Neutral-tone syllables are stored with their base tone plus a
  `neutral: true` flag where relevant.
- Do not invent example sentences, meanings or audio. If something is missing, leave a visible
  `TODO` in the data file and list it in the final report.
- **Credit and permission:** the original workbook belongs to its author (TikTok/Telegram `@le.20.30`).
  Keep the credit line in the footer and on the download page. Do not publish publicly until the owner
  of the website confirms they have the author's permission to reuse the content and the 李墨 seal.

## 4. Tech stack (default; change only with a written reason)

- **Astro** (static output) + TypeScript
- Small interactive islands in vanilla TS or Preact (audio buttons, quiz, stroke player)
- **hanzi-writer** for stroke animation and writing practice
- Plain CSS with design tokens as CSS variables (see `DESIGN.md`); no heavy UI framework
- Hosting target: any static host (Cloudflare Pages, Netlify, GitHub Pages). No server code.
- Fonts self-hosted (Noto Serif SC, Noto Sans SC, plus the Latin fonts in `DESIGN.md`)

Why: the site is mostly content, it must be fast on phones, and it must work offline-friendly.

## 5. Project structure

```
/
├─ AGENT.md
├─ DESIGN.md
├─ astro.config.mjs
├─ public/
│  ├─ downloads/
│  │  ├─ HSK1_Writing_Practice_Strokes.pdf
│  │  └─ HSK1_Writing_Practice_English.pdf
│  ├─ audio/
│  │  ├─ syllables/        # nǐ3.mp3, hao3.mp3 ... one file per toned syllable
│  │  └─ words/            # 你好.mp3 ...
│  └─ fonts/
├─ src/
│  ├─ data/
│  │  ├─ hsk1.json         # lessons -> characters
│  │  ├─ pinyin.json       # initials, finals, tones, rules, comparisons
│  │  └─ levels.json       # HSK1 open, HSK2-6 locked
│  ├─ components/          # AudioButton, CharacterCard, SyllableBreakdown, StrokePlayer,
│  │                       # ToneChip, LockedLevelCard, DownloadButton, Quiz
│  ├─ layouts/
│  ├─ pages/
│  │  ├─ index.astro
│  │  ├─ start-here/       # pinyin module
│  │  ├─ hsk1/[lesson].astro
│  │  ├─ characters/index.astro, [char].astro
│  │  └─ download.astro
│  └─ styles/tokens.css, global.css
└─ scripts/
   ├─ build-hsk1-json.py   # data.py -> hsk1.json
   ├─ build-syllables.py   # pinyin -> {initial, final, tone}
   └─ check-audio.ts       # fails the build if a referenced audio file is missing
```

## 6. Pinyin & Tones module ("Start Here")

This is the heart of the site. It comes **before** Lesson 1 and is linked from every lesson.

### 6.1 Pages (in order)
1. **How Mandarin sounds work**: syllable = initial + final + tone (example: 好 = h + ao + 3rd tone).
2. **Tones**: four tones + neutral, contour graphic, audio, minimal pairs (mā má mǎ mà), tone-mark placement.
3. **Initials**: grouped by mouth position, each with audio and an example character from HSK 1.
4. **Finals**: simple, compound, nasal; with audio and examples.
5. **Spelling rules**: y / w, ü, abbreviations, apostrophe, "special i".
6. **Tricky pairs**: z / zh / j, c / ch / q, s / sh / x, r, plus b/p, d/t, g/k (aspiration).
7. **Tone changes**: third-tone rule, 不, 一.
8. **Practice**: listen-and-pick quizzes for tones, initials, and tricky pairs.

### 6.2 Initials (21 + 2 glides)

| Group | Initials | Notes |
|---|---|---|
| Lips | b p m f | b / p differ by aspiration (a puff of air) |
| Tongue tip | d t n l | d / t aspiration pair |
| Back of tongue | g k h | g / k aspiration pair |
| Tongue blade ("palatal") | j q x | only with i- or ü-type finals |
| Curled tongue ("retroflex") | zh ch sh r | tongue tip curls back |
| Flat tongue tip | z c s | tongue tip behind upper teeth |
| Glides | y w | spelling replacements for i / u / ü at the start of a syllable |

### 6.3 Finals

- **Simple:** a o e i u ü
- **Compound:** ai ei ao ou
- **Nasal:** an en ang eng ong
- **i-group:** ia ie iao iu ian in iang ing iong
- **u-group:** ua uo uai ui uan un uang (ueng)
- **ü-group:** üe üan ün
- **er** (the "r" ending, as in 儿 / 玩儿) is a final on its own
- **Special "i"**: after zh ch sh r z c s, the letter i is not the vowel in 你. It is a buzzed
  sound (zhi, chi, shi, ri, zi, ci, si). Teach this with audio. Examples in HSK 1: 是 shì, 吃 chī, 字 zì.

### 6.4 Tones

| Tone | Mark | Contour | Example |
|---|---|---|---|
| 1st | ā | high and flat | mā 妈 |
| 2nd | á | rising | má |
| 3rd | ǎ | falling then rising (low) | mǎ |
| 4th | à | sharp falling | mà |
| Neutral | a | light and short, no mark | ma 吗 |

**Tone-mark placement:** a or e takes the mark; in **ou** the mark goes on **o**; otherwise the mark goes on the
**last** vowel (so **iu → iú**, **ui → uí**). Examples: hǎo, xiè, jiǔ, duì.

### 6.5 Spelling rules (each gets a short card with an example)

1. **y / w replace i / u / ü at the start:** i → yi, in → yin, ing → ying, u → wu, ü → yu, üe → yue, üan → yuan, ün → yun.
2. **ü loses its dots after j q x y:** ju, qu, xu, yu are really jü, qü, xü, yü. After n and l the dots stay: nǚ 女, lǜ.
3. **Abbreviated finals:** iou → iu (liú), uei → ui (duì), uen → un (kūn).
4. **Apostrophe** separates syllables that could merge: xī'ān 西安 (not xian).
5. **Special i** after zh ch sh r z c s (see 6.3).
6. **Neutral tone** carries no mark: ma 吗, me 么, de 的, men 们.
7. **Capital letters and word spacing:** pinyin is written by word, not by character (xièxie, not xiè xiè).

### 6.6 Tricky pairs (core comparison content)

Each pair needs: a side-by-side card, mouth-position text, a **minimal-pair audio list**, and a quiz.

| Pair / trio | What differs | Teaching cue | HSK 1 examples |
|---|---|---|---|
| **z vs c** | aspiration | z = no puff, c = puff | 在 zài / 菜 cài |
| **zh vs ch** | aspiration | same, with a curled tongue | 这 zhè / 吃 chī |
| **j vs q** | aspiration | same, tongue blade | 几 jǐ / 去 qù |
| **z vs zh vs j** | tongue position | flat tip / curled tip / flat blade | 在 / 这 / 家 |
| **s vs sh vs x** | tongue position | flat tip / curled tip / flat blade | 岁 suì / 是 shì / 谢 xiè |
| **c vs ch vs q** | tongue position + aspiration | | 菜 cài / 吃 chī / 去 qù |
| **r** | not like English r | tongue curled, no tongue touch | 人 rén / 热 rè |
| **b vs p, d vs t, g vs k** | aspiration | hold a paper in front of your lips | 不 bù / 朋 péng |
| **n vs l** | nose vs side of tongue | | 女 nǚ / 里 lǐ |
| **-n vs -ng** | final nasal | tongue up vs back | 们 men / 想 xiǎng |

Rule to display: **j, q, x are never followed by a, o, e or u-type finals; z c s / zh ch sh / g k h are never followed by i-type or ü-type finals.**
(This helps learners predict spelling.)

### 6.7 Tone changes
- **Third + third:** the first becomes second. 你好 is written **nǐ hǎo** but said **ní hǎo**. The site always shows the written tone and marks the spoken one with a small badge.
- **不:** bù, but **bú** before a fourth tone (不是 bú shì, 不客气 bú kèqi).
- **一:** yī alone, **yí** before a fourth tone (一个 yí gè), **yì** before tones 1–3 (一天 yì tiān).
- The pinyin shown in vocabulary stays the dictionary form; tone-change badges are added only where a rule applies.

## 7. Lesson pages (HSK 1, lessons 1–15)

For every lesson, in this order:

1. Lesson header (lesson number, list of characters, **Download PDF** button).
2. **Vocabulary grid**, one `CharacterCard` per character:
   - character (large), pinyin, English meaning, stroke count
   - **audio button** (syllable and, where available, a word example)
   - **SyllableBreakdown**: `n | ǐ | 3rd tone` shown as three chips (initial, final, tone), each tappable for audio
3. **Stroke player** (`hanzi-writer`): watch, then draw it yourself.
4. **Practice sheet preview**: the same grid as the PDF (full character, stroke-by-stroke, trace, empty boxes).
5. **Mini quiz**: hear a syllable and pick the character; pick the pinyin; pick the meaning.
6. Previous / next lesson links.

### Syllable breakdown data model

```ts
type Syllable = {
  pinyin: string;        // "nǐ"
  numbered: string;      // "ni3"
  initial: string | "";  // "n" ("" for zero-initial like ài)
  final: string;         // "i"
  tone: 1 | 2 | 3 | 4 | 0;  // 0 = neutral
  audio: string;         // "/audio/syllables/ni3.mp3"
};

type Character = {
  char: string;          // "你"
  syllables: Syllable[]; // usually 1; list more only for multi-reading characters
  english: string;
  strokes: number;       // from hanzi-writer-data
  lesson: number;        // 1..15
  notes?: string;        // e.g. "xìng in 高兴"
  words?: { zh: string; pinyin: string; english: string; audio?: string }[];
};
```

Generate `initial` / `final` / `tone` with a script and **verify against the tables in section 6**.
Fail the build if any pinyin cannot be split.

## 8. Download feature (required)

- A **Download PDF** button must always be reachable:
  1. In the **header** on every page (desktop: right side; mobile: icon + label in the top bar).
  2. On the **home page hero**.
  3. On every **lesson page header**.
  4. In the **footer**.
- A dedicated `/download` page lists:
  - `HSK1_Writing_Practice_Strokes.pdf` (pinyin, English, stroke count and stroke order)
  - `HSK1_Writing_Practice_English.pdf` (pinyin and English only)
  - file size and page count next to each button
- Implementation: a normal `<a href="/downloads/…pdf" download>`; no JavaScript required. Track clicks only if analytics is added later.
- The button uses the primary red style from `DESIGN.md` and must be visible without scrolling on a phone.

## 9. Locked levels

- `levels.json` holds `{ id, title, status: "open" | "locked", description }`.
- Locked cards (HSK 2–6): dimmed, lock icon, label "Coming soon", **not** a link. They must be keyboard-focusable with an accessible name like "HSK 2, locked, coming soon".
- No fake content behind locked levels. A route for a locked level returns a friendly "coming soon" page, not a 404.
- Unlocking a level must only require changing `status` to `"open"` and adding its data file.

## 10. Audio

Order of preference:
1. **Pre-generated audio files** (consistent, offline-friendly). Generate every toned syllable of the
   HSK 1 list, plus the words, with a single high-quality Mandarin voice. Store as small `.mp3` / `.m4a`.
2. **Fallback**: browser `speechSynthesis` with `lang="zh-CN"` when a file is missing. Show a small notice that this voice may be less accurate.

Rules:
- One shared `AudioButton`; only one sound plays at a time; no autoplay.
- Every audio button has an accessible name ("Play nǐ, third tone").
- For tricky-pair pages, record minimal pairs back to back (zài, cài, zhè, chī ...) so the learner can compare.
- Record who or what produced the audio (voice name, tool, date) in `public/audio/CREDITS.md`.
- If native-speaker recordings are available later, they replace generated files with identical file names.

## 11. Progress and storage

- Browser `localStorage` only: completed lessons, quiz scores, last visited page.
- Wrap every read and write in try/catch and render correctly when storage is empty.
- Provide a "Reset progress" action. Do not collect personal data.

## 12. Accessibility and performance

- WCAG AA contrast (check pink and cream combinations in `DESIGN.md`).
- Never rely on color alone for tones: always show the tone mark and the contour icon.
- Full keyboard use; visible focus ring; `lang="zh-Hans"` on Chinese text, `lang="en"` elsewhere.
- Respect `prefers-reduced-motion` (stroke animations become step-by-step buttons).
- Lighthouse targets on mobile: Performance ≥ 90, Accessibility ≥ 95.
- Chinese font subsetting: ship only the characters used (HSK 1 set) to keep fonts small.

## 13. Agent working rules

**Do**
- Work in small steps; after each step run `npm run build` and fix errors before moving on.
- Reuse tokens from `DESIGN.md`; never hard-code colors.
- Keep the pinyin tables in `pinyin.json` and render pages from data, not from copied HTML.
- Add a short test or check script for each data transformation.
- Tell the owner when something is missing or uncertain (audio, permissions, meanings).

**Do not**
- Add a backend, database, tracking, ads, or third-party scripts.
- Invent Chinese content, pinyin, or audio.
- Remove the credit to the original workbook author.
- Unlock HSK 2–6.
- Add large UI libraries without a written reason.

## 14. Milestones

1. **M1 Foundation:** Astro project, tokens, layout, header with Download button, home page, locked level cards.
2. **M2 Data:** `hsk1.json` + syllable splitting + stroke counts; character index page.
3. **M3 Pinyin module:** tones, initials, finals, rules, tricky pairs (text + tables first, audio second).
4. **M4 Audio:** generate and wire syllable/word audio; `AudioButton`; fallback.
5. **M5 Lessons 1–15:** cards, breakdown chips, stroke player, practice preview.
6. **M6 Quizzes and progress.**
7. **M7 Download page, accessibility pass, performance pass, deploy.**

## 15. Definition of done (v1)

- [ ] All 15 lessons render from data; every character shows pinyin, meaning, stroke count, audio, breakdown.
- [ ] Start Here module complete, including all tricky pairs with audio.
- [ ] Download button visible in header, home, lessons and footer; both PDFs download.
- [ ] HSK 2–6 shown as locked and not clickable.
- [ ] Colors and fonts match `DESIGN.md`.
- [ ] Lighthouse and accessibility targets met.
- [ ] `public/audio/CREDITS.md` and the author credit are present.
- [ ] Final report lists anything that is still a TODO.

## 16. Open questions for the owner

1. UI language: English only for v1, or English + Arabic from the start?
2. Permission from the original workbook author (and use of the 李墨 seal)?
3. Audio: generated voice for v1, or record a native speaker?
4. Site name and domain (placeholder: 一起加油).

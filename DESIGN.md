# DESIGN.md — 一起加油 Design System

The site must look like the HSK1 workbook: a warm paper background, a red seal accent,
soft cherry-blossom pink, and a quiet sage-green sky. Calm, clean, and a little traditional,
but never cluttered. Learners should feel focused, not overwhelmed.

> Hex values below were taken by eye from the PDF cover and practice pages. Before launch,
> sample them from the cover image with a color picker and update `tokens.css` if needed.

---

## 1. Design principles

1. **Paper first.** Cream background, white cards, thin warm borders. Looks like a workbook.
2. **One strong accent.** Seal red is for primary actions and key labels. Pink is decoration and soft highlight.
3. **Big characters, small chrome.** The Chinese character is always the hero of a card.
4. **Pinyin is never decoration.** It is always readable (never tiny, never low contrast).
5. **Sound is one tap away.** Every character, syllable and word has a visible audio button.
6. **Mobile first.** Most learners will be on a phone.

## 2. Color tokens

```css
:root {
  /* Surfaces */
  --paper:        #FBF4EE;  /* page background (workbook cream) */
  --card:         #FFFFFF;  /* cards, practice boxes */
  --sky:          #D9E3DE;  /* sage-green sky from the cover; section bands */
  --stone:        #E3D6CC;  /* dividers on paper */

  /* Brand */
  --seal:         #B83A2E;  /* primary red (seal stamp, headings accents) */
  --seal-dark:    #8F2A21;  /* hover / pressed */
  --seal-soft:    #F3DAD6;  /* tinted backgrounds, badges */
  --blossom:      #E9A9B8;  /* cherry-blossom pink (decoration, highlights) */
  --blossom-deep: #D97A93;  /* pink for emphasis */
  --roof:         #3F6F6A;  /* temple-roof teal (secondary accent, links on sky) */

  /* Text */
  --ink:          #2B2B2B;  /* body and Chinese characters */
  --ink-soft:     #4A4A45;  /* big titles like "HSK1" */
  --ink-muted:    #6B6B66;  /* secondary text (AA on --paper) */

  /* Practice grid (田字格) */
  --grid-border:  #D49A95;
  --grid-guide:   #E8B4B0;  /* dashed cross lines */
  --trace:        #CFCFCF;  /* grey tracing character */

  /* Feedback */
  --ok:           #3F7F5F;
  --warn:         #C98A2B;
  --error:        #B83A2E;  /* same as seal; always pair with an icon and text */

  /* Locked */
  --locked-bg:    #EFE7DF;
  --locked-ink:   #8A8A85;

  /* Tones (always combined with the tone mark and contour icon) */
  --tone-1:       #C0392B;
  --tone-2:       #C98A2B;
  --tone-3:       #3F7F5F;
  --tone-4:       #3F6F8F;
  --tone-0:       #8A8A85;
}
```

**Usage rules**
- Page = `--paper`; cards = `--card` with a 1px `--stone` border (or `--grid-border` for writing boxes).
- Primary buttons = `--seal` with white text; hover `--seal-dark`.
- Never put `--blossom` text on `--paper` (contrast too low). Use it for fills, borders, illustrations.
- Body text `--ink` on `--paper` and `--card`; secondary text `--ink-muted` only at 14px or larger.
- A dark mode is **not** part of v1. If added later, keep the seal red and invert the paper to a warm charcoal.

## 3. Typography

| Role | Font | Notes |
|---|---|---|
| Chinese display (characters on cards) | **Noto Serif SC** (500–700) | traditional, brush-like feel, matches workbook |
| Chinese UI / small text | **Noto Sans SC** (400–500) | |
| Latin headings | **Playfair Display** (700) | echoes the bold serif "HSK1" on the cover |
| Latin body and **pinyin** | **Source Sans 3** (400–700) | full tone-mark support (ā á ǎ à ē é ě è ī í ǐ ì ō ó ǒ ò ū ú ǔ ù ǖ ǘ ǚ ǜ) |

Always include fallbacks: `"Noto Serif SC", "Songti SC", "SimSun", serif`.

| Token | Size | Use |
|---|---|---|
| `--text-hero-char` | 96–120px | single character in lesson/character page |
| `--text-card-char` | 56–64px | character in a card |
| `--text-pinyin-lg` | 24px, weight 700, `--seal` | pinyin on cards |
| `--text-h1` | 36–44px | page titles |
| `--text-body` | 17–18px / 1.6 | body |
| `--text-small` | 14px | captions, stroke count |

Rules: pinyin is **never** smaller than 16px. Tone marks must stay visible at all sizes; check them on mobile.
Set `lang="zh-Hans"` on Chinese runs so the correct glyph forms are used.

## 4. Layout and spacing

- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64.
- Max content width 1080px; reading text 68ch.
- Corners: cards 12px, buttons 999px (pill), practice boxes 2px (square like paper boxes).
- Shadow: very soft only (`0 1px 2px rgba(43,43,43,.06)`); the look is flat paper, not glass.
- Breakpoints: 480 / 768 / 1080.
- Page rhythm: cream header → hero → alternating `--paper` and `--sky` bands.

## 5. Brand and imagery

- Logo: the four characters 一起加油 in `--seal`, vertical on desktop hero, horizontal in the header.
- Hero illustration: cherry-blossom branch and temple roof in the style of the PDF cover, on `--sky`.
  Use the original artwork only with the author's permission; otherwise commission or generate a similar original.
- The red square seal (李墨) belongs to the workbook author. Do not reuse it as the site logo without permission.
  A generic red seal stamp shape with the site's own character is the safe alternative.
- Decorative petals: sparse, low opacity, never behind text.

## 6. Components

### 6.1 Header
- Cream background, thin `--stone` bottom border, sticky.
- Left: logo. Center (desktop): Start Here · HSK 1 · Characters · Download. Right: **Download PDF** button.
- Mobile: logo left, **Download icon + label** and menu button right. The download button is never hidden in the menu.

### 6.2 Download button (required everywhere listed in AGENT.md)
- Pill, `--seal` background, white text, 44px minimum height.
- Icon: downward arrow into a tray, left of the label "Download PDF".
- Secondary variant (outline): `--seal` border and text on transparent, used in the footer and next to lesson titles.
- Shows file size in a small muted label on the `/download` page ("PDF · 4.2 MB").
- Focus ring: 3px `--blossom-deep` offset 2px.

### 6.3 Level card (course map)
- **Open (HSK 1):** white card, seal accent bar on the left, title, "15 lessons · 248 characters", button "Start learning".
- **Locked (HSK 2–6):** `--locked-bg`, text `--locked-ink`, lock icon, label "Coming soon", no hover lift, not a link, `aria-disabled="true"`.

### 6.4 Character card
```
┌───────────────────────┐
│ 🔊                    │
│          你           │   56–64px Noto Serif SC
│          nǐ           │   24px bold, --seal
│          you          │   16px, --ink
│  n · i · 3rd tone     │   SyllableBreakdown chips
│  7 strokes            │   14px, --ink-muted
└───────────────────────┘
```
- White card, 12px corner, tap to open the character page.
- The audio button is a 44×44 circle (`--seal-soft` fill, seal icon).

### 6.5 Syllable breakdown (initial · final · tone)
- Three chips in a row: initial (neutral stone chip), final (sky chip), tone (tone-colored chip with mark and tiny contour line).
- Each chip is tappable to play just that part (initial alone is not always pronounceable, so initial chips play the syllable with that initial emphasized).
- Zero initial is shown as a dashed empty chip labeled "∅".

### 6.6 Tone chip and contour icon
- Contour icons: 1 flat line, 2 rising, 3 dip-and-rise, 4 falling, neutral short dot.
- Color + mark (ā á ǎ à) + icon, so color is never the only signal.

### 6.7 Stroke player and practice grid
- Square 田字格 box: white fill, `--grid-border` 1px, dashed `--grid-guide` cross, same as the PDF.
- Complete character in `--ink`; each new stroke highlighted in `--seal`; trace characters `--trace`.
- Stroke steps are numbered in the corner (10px, `--ink-muted`).
- Controls: Play, Pause, Step forward/back, Speed, "Now you write it" (hanzi-writer quiz mode).
- Reduced motion: animation off, step buttons only.

### 6.7b Practice sheet preview
- Mirrors the PDF row: full character → stroke steps → trace boxes → empty boxes.
- On narrow screens the rows scroll horizontally inside their own container; the page itself never scrolls sideways.

### 6.8 Comparison card (tricky pairs)
- Two or three columns (z / zh / j), each with: the letter huge in Playfair, mouth-position drawing or description,
  audio button, and one HSK 1 example character.
- A highlighted row "What differs": aspiration, tongue position, or both.
- Quiz button below: "Which one did you hear?"

### 6.9 Pinyin chart
- Initials and finals as tappable grids; each cell plays its sound.
- Groups separated by thin `--stone` lines with small uppercase group labels.
- Sticky "Tone marks" legend on mobile.

### 6.10 Quiz
- One question per screen, 3–4 large answer buttons.
- Correct = `--ok` outline + check icon + text "Correct". Wrong = `--error` outline + cross icon + the right answer shown.
- Progress bar in `--blossom`, filled part `--seal`.

### 6.11 Footer
- `--sky` band, credit line "Based on the HSK1 workbook by @le.20.30", outline Download button, small links.

## 7. Page layouts

**Home**
1. Hero: logo, one-sentence promise, buttons **Start here** (primary) and **Download PDF** (outline).
2. Course map: HSK 1 open card + five locked cards (HSK 2–6).
3. "How it works": Listen → Spell → Write.
4. Footer.

**Start Here (pinyin module)**: left sidebar with the 8 steps on desktop; a top stepper on mobile.

**Lesson page**: title row with lesson number, characters count, outline Download button;
card grid (2 columns on phone, 4 on desktop); stroke player; practice preview; quiz; prev/next.

**Characters index**: search box, filter by lesson, grid of small cards.

**Download page**: two file cards (cover thumbnail, title, description, size, **Download PDF** button).

## 8. Motion

- 150–250ms ease-out for hovers and focus; petals drift slowly only on the home hero (off with reduced motion).
- Stroke animation speed adjustable (0.5×, 1×, 2×).
- No autoplay audio; no bouncing or flashing.

## 9. Accessibility checklist

- [ ] Text contrast ≥ 4.5:1 (check `--ink-muted` on `--paper`, white on `--seal`).
- [ ] Tap targets ≥ 44×44px.
- [ ] Focus visible on every control.
- [ ] Tones: mark + icon + color.
- [ ] Locked cards announced as locked.
- [ ] Audio buttons labeled with syllable and tone.
- [ ] Stroke animation respects reduced motion.
- [ ] RTL-ready: use logical CSS properties (`margin-inline-start`, etc.); Chinese and pinyin runs stay left-to-right.

## 10. Do and don't

**Do** keep generous whitespace, large characters, and one red accent per screen area.
**Don't** use gradients, glossy effects, neon colors, or more than two accent colors in a single component.
**Don't** place pink text on cream, or red text on pink.

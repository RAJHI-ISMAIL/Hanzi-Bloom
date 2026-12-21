# 一起加油

Needs Node 22.12+.

    npm install
    npm run dev       # local preview
    npm run build     # type-check and build into dist/
    npm run contrast  # colour contrast check

## Status: milestones 1 and 3 (text) done

Done: tokens, fonts, layout, header/footer, home page, locked HSK 2-6, download page.

## TODO
- Pinyin module: examples for initials f, t, w and many finals (fill from data.py).
- Recorded audio; pages currently use the device voice. Tone quiz needs recordings.
- Mouth-position drawings and longer minimal-pair lists for tricky pairs.
- Zero-initial / chip audio on the breakdown example.
- Add `data/vocab.source.py` (the workbook's data.py).
- Add both PDFs to `public/downloads/` (download links turn on at the next build).
- Confirm the original author's permission before publishing.
- Hero artwork (blossom branch and temple roof) is not made yet.
- HSK 1 level card counts (15 lessons, 248 characters) are from AGENT.md, not yet checked against data.

## Changes from DESIGN.md, for contrast
- Text on `--sky` uses `--seal-dark` (`--seal` is 4.34:1 there).
- Locked card text uses new `--locked-text` (`--locked-ink` is 2.84:1).

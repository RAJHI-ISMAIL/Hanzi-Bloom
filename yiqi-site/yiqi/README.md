# 一起加油

Needs Node 22.18+.

    npm install
    npm run dev       # local preview
    npm run build     # tests, type-check, static site in dist/
    npm run contrast  # colour contrast check

## Built
Home, locked HSK 2-6, Start Here (8 pages), lesson pages 1-15, character index and pages,
stroke animation and writing practice, practice sheets, quizzes, local progress, download page.

## Adding the vocabulary
`src/data/hsk1.json` is empty, so the site shows the preview set in `src/data/preview.json`.
Fill hsk1.json as below (generate it from data.py; do not retype by hand):

    { "characters": [ { "char": "好", "readings": ["hǎo"], "english": "...", "lesson": 1, "notes": "optional" } ] }

Stroke counts, initial/final/tone, lessons and quizzes are derived at build time.
The build fails on pinyin it cannot split.

## TODO
- data.py, and the script converting it to hsk1.json.
- Both PDFs in `public/downloads/`.
- Recorded audio and `public/audio/CREDITS.md`, plus the missing-audio check. The device voice is used now.
- Word examples and tone-change badges on lesson cards; initial/final/tone chips that play audio.
- Tone quiz; more pinyin examples; mouth-position drawings.
- Chinese font subsetting and a Lighthouse run.
- Author's permission, then deploy `dist/` to a static host.

## Changes from DESIGN.md, for contrast
- Text on `--sky` uses `--seal-dark`.
- Locked card text uses `--locked-text`.

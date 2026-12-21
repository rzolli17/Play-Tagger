# Architecture — Play Tagger
Last verified against code on `main` @ `8c48aec`, 2026-12-21.

## Files
| File | Size | Role |
|---|---|---|
| `index.html` | ~17 KB | Entire UI, styles, app state, speech handling, CSV export. Inline `<script>`. |
| `matcher.js` | ~8 KB | Pure matching logic. UMD-ish: `window.Matcher` in browser, `module.exports` in Node. |
| `README.md` | — | User-facing blurb and live link. |

No dependencies, no bundler, no tests. GitHub Pages serves the repo root from `main`.

## Data model (localStorage, prefix `pt.`)
- `pt.sheet` — raw play sheet text (string) or absent (then the built-in `SAMPLE` list is used).
- `pt.game` — `{ name, started (ISO), plays: [Play] }`
- `pt.quarter` — `'1' | '2' | '3' | '4' | 'OT'`
- `pt.history` — array of up to 20 past `game` objects (saved when "New game" is pressed).

`Play` = `{ quarter, time (ISO), tags: [string|null per category], heard, level: 'good'|'check'|'miss', confidence (0–1, 2dp), manual: bool }`.
`tags[i]` lines up with category `i` of the **current** sheet. Changing the sheet's category order mid-game misaligns old plays.

## Play sheet format (parsed by `Matcher.parseSheet`)
```
# Formation          <- starts a category (header text = CSV column name)
Ace Triple Left
Four Verts | 4 verts | verticals   <- name | alias | alias
```
Blank lines ignored. Lines before any header go into a "Call" category.

## Speech flow (`index.html`)
1. `touchstart`/`mousedown` on the big button → new `webkitSpeechRecognition` with `continuous`, `interimResults`,
   `maxAlternatives = 5`, `lang = en-US`.
2. Safari ends sessions on its own; `onend` restarts while the button is held, keeping finished chunks in `done`.
3. Release → `rec.stop()`, wait up to 1.2 s for the final result, then `finish()`.
4. `finish()` builds candidates: top pick of earlier chunks + each alternative of the last chunk.
5. `Matcher.match(candidates, cats)` → best candidate by confidence → `addPlay()` → save, render, vibrate.
Errors: `not-allowed` (mic blocked) and `network` (no connection) show a message.

## Matcher algorithm (`matcher.js`)
1. **normalize**: lowercase, strip punctuation, hyphens to spaces, number words to digits ("twenty four" → 24,
   "two four" → 24).
2. **FILLER words** ignored unless they belong to a sheet entry: mike, just, called, call, calling, the, a, uh, um,
   okay, ok, and, its, next, play, is.
3. **wordSim**: max of spelling similarity (Levenshtein) and a sound-alike key (`soundKey`: ph→f, c→k/s, z→s, drop
   vowels after first letter, strip plural s) × 0.95. Numbers must match exactly.
4. **scoreWindow / bestSpan**: each entry (and alias) is aligned in order to a contiguous window of transcript words
   (window length n−1..n+1), DP alignment score / n, minus 0.08 per extra word, plus a tiny bonus for longer entries.
5. **matchOne**: score every entry in every category, sort, then greedily assign the best non-overlapping span per
   category. Category left blank if score < `THRESHOLD` (0.62).
6. **Confidence** = lowest filled score. If any category is blank, capped at `SURE − 0.01` (0.84).
   Level: ≥ 0.85 `good` (green), ≥ 0.62 `check` (yellow), else `miss` (red).

Public API: `{ normalize, soundKey, parseSheet, match, THRESHOLD, SURE }`.

## CSV export
Columns: `Play #, Quarter, Time, <one per category>, Heard, Confidence, Fixed by hand`.
File name from game name or `game-YYYY-MM-DD.csv`. Uses `navigator.share` with a File when supported.

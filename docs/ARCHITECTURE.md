# Architecture — Play Tagger
Last verified against code on `main` @ `8c48aec`, 2026-12-21.

## Files
| File | Size | Role |
|---|---|---|
| `index.html` | ~17 KB | Entire UI, styles, app state, speech handling, CSV export. Inline `<script>`. |
| `matcher.js` | ~8 KB | Pure matching logic. UMD-ish: `window.Matcher` in browser, `module.exports` in Node. |
| `sw.js` | ~2 KB | Service worker: keeps a saved copy of the app so it opens with no signal. |
| `tests/matcher.test.js` | — | Matcher tests with made-up plays. Not loaded by the app. |
| `README.md` | — | User-facing blurb and live link. |

No dependencies, no bundler. GitHub Pages serves the repo root from `main`.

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
`# Motion (optional)` marks a category that may be left out of a call without turning it yellow. The marker is not part
of the category or CSV column name. Headings without it are required.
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
   category. Category left blank if score < `THRESHOLD` (0.62). A word listed in several categories is held back and
   placed last (`placeShared`): follow the sheet's category order, then fill required categories first. An entry whose
   best words were taken is re-scored and goes back in line behind stronger matches.
6. **Confidence** = lowest filled score. If a required category is blank, or a heard word matched
   nothing on the sheet, capped at `SURE − 0.01` (0.84).
   Level: ≥ 0.85 `good` (green), ≥ 0.62 `check` (yellow), else `miss` (red).

7. **Choosing between the recognizer's guesses**: highest sum of category scores, minus 0.25 per unmatched word.
   Ties keep the recognizer's order.

Public API: `{ normalize, soundKey, parseSheet, match, THRESHOLD, SURE }`.

## Opening offline (`sw.js`)
On each open, it tries for up to 3 s to download `index.html` and `matcher.js`. They are saved together or not at all,
then the page is served from the saved copy. Failed, slow, redirected or unrecognized downloads keep the previous version.
Play data is not touched (it stays in localStorage). Voice still needs a connection.

## CSV export
Columns: `Play #, Quarter, Time, <one per category>, Heard, Confidence, Fixed by hand`.
File name from game name or `game-YYYY-MM-DD.csv`. Uses `navigator.share` with a File when supported.

# Status — Play Tagger
Last verified: 2026-12-21 (repo, live code, chat history and email all checked on this date).

## One-line summary
Prototype is **built and live**, the dad's real call sheet has been **converted to the app's format**, and work is
**paused waiting on Dad's answers** to how he says calls and what he logs. No code changes since 2026-10-07.

## What exists today
- Live web app: https://rzolli17.github.io/Play-Tagger/
- Code on `main` (3 commits, all 2026-10-06/07): `d1f9f93` initial commit, `3a58503` add prototype, `8c48aec` fix README link.
- No open PRs or issues on GitHub.

### Features working in the shipped prototype
- Hold-to-talk button (iPhone Safari Web Speech API, `webkitSpeechRecognition`, up to 5 alternatives).
- Fuzzy matching of the transcript against a play sheet split into categories (Formation, Play, etc.).
- Confidence color per play: green = sure, yellow = check, red = not recognized.
- Running play log with play #, quarter (Q1–Q4, OT), time, matched call, and what was heard.
- Tap any play to fix or delete it; "Tap a play" grid to tag with no voice at all.
- "Type a test call" box to test matching without a mic.
- Play sheet editor tab (paste text, `# Category` headers, `|` aliases). Ships with a generic sample list.
- Saves to the phone after every tag (localStorage). Screen wake lock while open.
- Export CSV via the iPhone share sheet (falls back to download).
- New game archives the old one (last 20 kept on the phone in `pt.history`).

## The real play sheet
- Reed uploaded Dad's call sheet on 2026-10-15. It is **not a list of plays**: each column is an independent
  word list, and a call is built from pieces (7 categories, about 125 terms; a few columns are empty).
- It was converted into the app's text format. That file and its details are kept **out of this repo** on purpose
  (see AGENTS.md rule 1). Reed has it privately; paste it into the app's Play sheet tab to use it.
- Verified 2026-12-21 with the current matcher: a typical real call splits correctly into its categories but shows
  **yellow (0.84)**, not green, because one category wasn't said. See "Known issues".

## In review (2026-12-28, branch `reed/matcher-and-offline`, not live until merged)
- Categories can be marked `(optional)`, shared words resolve better, the fullest guess wins, and the app opens offline.
- Local check on 1,664 made-up typed calls from the real sheet: 87.0% exact before, 99.8% after with four categories
  marked optional. This is clean text, not voice.

## Known issues
1. **Real calls stay yellow until the sheet is marked up.** The sheet on the phone needs `(optional)` on the categories
   Dad skips. Which ones depends on his answers.
2. **A tag right after a play can look like a longer play name.** The longer name wins, and the call can show green.
3. Voice recognition on iPhone needs a data connection. Offline, only the tap grid works.
4. Untested in real game noise. The planned 50-call noise test (pass bar 45/50) has not been reported as done.
5. Unknown: whether voice was ever confirmed working on Reed's or Dad's phone, and whether it was used at a game.
   The first target game was Fri 2026-10-09. Reed never reported back on either.

## Blocked on
Dad's answers to the questionnaire (see ROADMAP.md), sent to him on 2026-10-29. As of 2026-12-21 there is **no reply**.

## Timeline
| Date | Event |
|---|---|
| 2026-10-07 | Plan written; prototype built with sample list; 13/13 sample misheard calls matched in testing |
| 2026-10-07 | Reed created the repo and enabled GitHub Pages; app pushed and live |
| 2026-10-09 | Target first game (outcome never reported) |
| 2026-10-15 | Reed uploaded the real call sheet; converted; 6 clarifying questions asked |
| 2026-10-29 | Recap given; 20-question list for Dad written and emailed to him |
| 2026-12-21 | Handoff docs written for the move to T3 |
| 2026-12-28 | Matcher fixes, offline opening and first automated tests built on a branch |

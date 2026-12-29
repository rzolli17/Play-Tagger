# AGENTS.md — Play Tagger

Read this first. It is the entry point for any AI agent (T3, Claude, Codex, etc.) working on this repo.
Last verified: 2026-12-21.

## What this is
A phone web app that lets a high school football coach (Reed's dad) tag offensive plays **by voice** during a game.
He holds a button, says the call (for example "Ace Triple Left 24 Power"), and the app matches the words
against his play sheet, logs the play, and exports the game as CSV for reports. It replaces manual typing in clunky
tagging software.

- **Owner:** Reed (GitHub `rzolli17`). End user: his dad, on an **iPhone in Safari**.
- **Live site:** https://rzolli17.github.io/Play-Tagger/ (GitHub Pages, `main` branch, root folder).
- **Repo:** https://github.com/rzolli17/Play-Tagger (**public**).

## Hard rules
1. **Never commit the real play sheet, game data, or anyone's personal info.** The repo is public. Reed was told
   "the code is public, the data stays on the phone." The real sheet lives only on the phone (localStorage) and in
   Reed's private notes (his local squad memory, outside this repo). Sample/placeholder play lists in code are fine.
2. **No build step, no server, no accounts.** Plain static files (`index.html`, `matcher.js`, `sw.js`). Keep it that way unless
   Reed decides otherwise (see `docs/ROADMAP.md` for the cloud-speech fallback that would change this).
3. **Must work in iPhone Safari.** Mic access needs HTTPS (GitHub Pages provides it). Test touch behaviour
   (hold-to-talk uses touchstart/touchend).
4. **Don't break saved data.** localStorage keys are `pt.sheet`, `pt.game`, `pt.quarter`, `pt.history`. If you change
   their shape, migrate old values.
5. **Deploys are instant.** Anything merged to `main` goes live on Dad's phone within a minute or two. Before a game
   day (Friday nights in season), freeze `main` by noon.

## Docs map
| File | What's in it |
|---|---|
| `docs/STATUS.md` | Where the project is right now, what's done, what's blocked, history timeline |
| `docs/ARCHITECTURE.md` | How the code works: files, data model, speech flow, matcher algorithm, play sheet format |
| `docs/ROADMAP.md` | Next steps, open questions waiting on Dad, backlog of later features |
| `docs/DECISIONS.md` | Decisions already made and why, so nobody re-litigates them |
| `README.md` | Short user-facing description |

## Quick start for an agent
```bash
# No install needed. Serve locally:
python3 -m http.server 8000   # then open http://localhost:8000
# Test the matcher in Node (it exports via module.exports):
node -e 'const M=require("./matcher.js");const c=M.parseSheet("# Formation\nAce\n# Play\nZone Dive");console.log(M.match(["ace zone dive"],c))'
```
Voice only works in a real browser over HTTPS or localhost; use the "Type a test call" box to test matching anywhere.
Run the matcher tests with `node --test tests/matcher.test.js` (nothing to install). Use made-up plays only in tests.
If you add a file the page loads, add it to `MARKS` and the fetch handler in `sw.js`, or it won't load offline.
If you change a line quoted in `MARKS`, phones reject the update. Keep those exact lines in the files.

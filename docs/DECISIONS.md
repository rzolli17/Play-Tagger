# Decisions — Play Tagger
Decisions already made, with the reason. Change one only if Reed asks.

| Date | Decision | Why |
|---|---|---|
| 2026-10-07 | Web app, not a native app | No App Store setup; could be on Dad's phone in two days. |
| 2026-10-07 | Browser's built-in speech recognition (Safari Web Speech API) | Free, ~1 s per call, no server. Cloud speech kept as the fallback. |
| 2026-10-07 | Hold-to-talk instead of always-listening | Cuts crowd noise and marks exactly where a call starts and ends. |
| 2026-10-07 | Fuzzy + sound-alike matching against the sheet, with aliases | Handles mishearings; aliases let accuracy improve after each test. |
| 2026-10-07 | Tap grid and edit on every play | Bad mic or no signal never means a lost game. |
| 2026-10-07 | All data on the phone (localStorage), CSV export for reports | No accounts or server; works after load with no signal (except voice). |
| 2026-10-07 | Host on GitHub Pages from a **public** repo, deploy from `main` root | Free HTTPS (required for mic). Reed agreed code is public, data is not. |
| 2026-10-07 | Real play sheet never committed | Keeps Dad's playbook private in a public repo. |
| 2026-10-07 | Push straight to `main` was the working mode for the prototype | Speed for the Friday deadline. With multiple agents, prefer branches + PRs. |
| 2026-10-07 | Friday scope = play call only; down/distance/result later | Keep the game-day flow to one spoken step. |
| 2026-10-07 | Freeze the app by noon on game days | Avoid a last-minute bug at kickoff. |

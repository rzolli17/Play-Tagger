# Roadmap — Play Tagger
Last updated: 2026-12-21.

## Next steps, in order
1. **Get Dad's answers** (Reed). The questionnaire below was emailed 2026-10-29; no reply yet. Questions 1 and 11 matter most.
2. **Tune the app to the real sheet** (agent), once answers arrive:
   - Add `(optional)` to the categories Dad skips, so complete calls show green, not yellow (the app supports this now).
   - Add aliases for how he pronounces the unusual terms on his sheet.
   - Add words for the sheet's empty columns if he uses them.
   - Add a Run/Pass column to the export (how to tell runs from passes is still to be confirmed with Dad).
   - Check that the rules for words shared between categories fit how he really says calls.
   - (The specific terms and questions are in Reed's private notes, not in this public repo.)
   - Add a small automated test file for the matcher using his real example calls (keep the real sheet out of the public repo; use a fixture that only contains the example calls, or keep the test local).
3. **Noise test** (Reed + Dad): 50 calls over loud crowd audio; pass bar 45/50 with no typing. Add aliases for misses and rerun. Repeat with the mic he'll use in games.
4. **Use at a game**, send the exported CSV, fix what it misheard.

## Open questions for Dad (sent 2026-10-29)
**How you say a call**
1. 4–5 real calls exactly as said out loud, in order. *(most important)*
2. Every part every time, or are some parts usually skipped?
3. Anything said before the call ("Mike just called...")?
4. Pronunciation of the unusual terms on the sheet.
5. Nicknames not on the sheet?

**The call sheet**
6. Are the empty columns used? What words?
7. Does the formation also give personnel, or is personnel called separately?
8. What does the direction word (left/right/center) apply to?
9. How to tell runs from passes on the sheet? Exceptions?
10. How often does the sheet change?

**What you tag**
11. What else is tracked per play (down, distance, yard line, hash, result, yards)? *(most important)*
12. Which during the game vs after?
13. Offense only, or defense/special teams too?
14. Current software (Hudl or other)? Want direct import?

**Game day**
15. Where he sits; Wi-Fi and cell signal there.
16. Phone mic, earbuds, or headset?
17. Anyone else there to help fix tags?

**After the game**
18. Reports wanted (run/pass split, by down & distance, most-called concepts, by formation...).
19. Who else needs the data and how they get it today.
20. Most annoying part of the current software.

## Backlog (deliberately "later")
- Down, distance, field position, result per play (would add a second spoken step).
- Built-in reports and charts in the app (CSV covers it for now).
- Export format that imports straight into the current tagging software (needs to know which software).
- Multiple users, accounts, cloud sync.
- **Cloud speech fallback** if Safari's built-in recognition fails the noise test: a transcription service that
  accepts a list of expected words (e.g. OpenAI or Deepgram), fed with the play sheet. Costs a few cents per game,
  needs an API key and a tiny server, so it breaks the "no server" rule. Reed's call.
- Reed has said he has "other ideas" for the app beyond the prototype; not yet written down anywhere.

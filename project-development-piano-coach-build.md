# Piano Practice Coach v2: build log

**Track:** project development · **Date:** 2026-11-28 · **Verification tier:** Full

## Summary
This build turns the single-file Piano Practice Coach into a multi-page static site. It keeps the dark, gold, Cormorant look and adds:
- a time-based plan with a guided session (countdown, chime, built-in tempo ladder)
- a full metronome
- a quick random-challenge page (playing, listening, theory)
- a private practice log with streak and weekly view
- copy and print for the plan
- light mode, fade-in animations, and offline/install support

All coaching content was verified and expanded by Nagi (see `project-development-piano-content-research.md`):
- 9 of 21 tips were revised and all 9 fun facts were corrected.
- 21 public-domain studies with IMSLP links, 8 warm-ups and 45 quick challenges were added.

**Known gaps:**
- No teacher review yet.
- One weak study pick (the arpeggio study).
- Not yet tested on a real phone, in Safari, or by ear.
- The About page needs the student's own words.
- The font still loads from Google.

## Who did what
- **Nagi (Senior Researcher):** content verification and new content (research brief + JSON).
- **Web Builder role (Rion's session):** site code, merging the content, testing.

## Verification (Full)
Tested with a headless-Chrome script, served over HTTP and opened as local files:
- All 7 pages load with no JavaScript errors.
- The plan adds up exactly for 15, 30, 45 and 60 minutes, with 6 challenges picked (the extras are marked deferred).
- Session runs start → time's up → next → finish; logged minutes match real practice time.
- Session save adds the entry to the log; the log page shows the right streak, week total and entries; manual add works.
- Quick challenge: the timer starts and "I did it" logs it.
- Metronome:
  - URL pre-fill works (`?bpm=60&step=4&ladder=1`).
  - Start and stop work.
  - Clean ✓ goes 60 → 64, and step back returns to 60.
  - Changing beats per bar redraws the dots.
- Copy plan works with a real mouse click, and the plan text was checked.
- Phone width (390px) has no sideways scrolling, and light mode was checked.

**Bugs found and fixed during testing:**
- **45/60-min plans 5 minutes short:** this happened when there was no listening content. That time now goes to the challenges.
- **Logged minutes inflated:** this happened if the timer fell behind, for example while the phone slept. Logged time is now capped at the block's length.
- **Copy:** the backup copy method now runs while the tap still counts.
- **Phone header:** the light/dark button wrapped onto the menu row, and the "Log" link was cut off.

## Before / after
| | v1 | v2 |
|---|---|---|
| Pages | 1 | 7 (Home, Plan, Quick, Metronome, Log, About, Privacy) |
| Questions | 2 | 3 (adds time) |
| Output | list of tips | timed session + guided mode |
| Content | 21 tips, 9 facts (several unverified) | verified tips, corrected facts, 21 studies, 8 warm-ups, 45 quick challenges, 18 genre listening picks, 9 theory pointers |
| Tools | none | metronome with tempo ladder, practice log |
| Works offline | no | yes (once published) |

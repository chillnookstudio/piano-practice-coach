# Piano Practice Coach: Progress

_Track: project development · Last updated: 2026-11-28 (launched)_

## 🌐 LIVE: https://oliviainaloha11-dev.github.io/piano-practice-coach/
- **Repo:** github.com/oliviainaloha11-dev/piano-practice-coach (public; GitHub Pages from `main`, HTTPS on).
- **Live check, 2026-11-28:**
  - all 7 pages load
  - a plan generates
  - the font loads
  - offline mode registered and cached 27 files
- **The About page's EDIT ME notes are hidden** (they're HTML comments, so visitors can't see them). For now the page shows a one-line placeholder intro. Replace it with your own words when you're ready.

## ☀️ Check these first
1. **Open `index.html`** (double-click it) and click through every page.
2. **Try a 15-minute plan end to end:** Plan → pick 2 challenges → Start guided session → finish → Save to log → check the Log page.
3. **Listen to the metronome and the chimes.** Are the click and the "time's up" bell pleasant? Tell me if something's too loud, sharp or quiet.
4. **Write your About story:** `about/index.html`, look for **EDIT ME** (2 spots).
5. **Read Nagi's research brief** (`project-development-piano-content-research.md`), especially the fun-fact corrections.
6. Ideally, ask your piano teacher to skim the tips. No teacher has reviewed them yet, and "reviewed by a piano teacher" would be great to say on the About page.
7. Decide on the name. "Piano Practice Coach" works, but it's generic for a web address.

## What's built
| Feature | Where | Status |
|---|---|---|
| Plan with a time question (15/30/45/60) → timed blocks | `plan/` | ✅ tested: every length adds up exactly |
| Guided session: countdown ring, pause, +1 min, back/next, chime, screen stays awake | `plan/` | ✅ tested |
| Mini metronome + tempo ladder inside focus blocks | `plan/` | ✅ tested |
| Copy plan / Print plan | `plan/` | ✅ copy tested with a real click; print uses a clean print style |
| Listening challenge + theory moment in every plan | `plan/` | ✅ |
| "Pick two for me" (random challenges) | `plan/` | ✅ |
| "New plan, same genre & time" / Start over | `plan/` | ✅ |
| Quick challenges: Playing / Listening / Theory / Surprise me, with a timer | `quick/` | ✅ tested |
| Metronome: tap tempo, subdivisions, accents, volume, ladder (manual or auto every N bars), keyboard shortcuts | `metronome/` | ✅ tested |
| Practice log: streak, 7-day bars, add/delete, download, clear | `log/` | ✅ tested |
| Light mode toggle (remembered) | every page | ✅ |
| Fade-in animations (turned off if the device asks for reduced motion) | every page | ✅ |
| Offline + install as an app | `sw.js`, manifest | ✅ written; only works once it's online |
| About + Privacy pages | `about/`, `privacy/` | ✅ (About needs your words) |

## Decisions I made on my own (change any of them)
- **Time split** (`LAYOUT` in `plan/plan.js`):
  - 15 min: warm-up + 2 challenges + play-through.
  - 30 min: adds a 3-min theory block.
  - 45 and 60 min: add a 5-min listening break halfway (it rests your hands too).
  - Challenges that don't fit are listed as "saved for next time".
- **Order matters:** the challenges you tap first get time first.
- **Each focus block has two halves:** the exercise first, then "use it on the hardest spot in your own piece".
- **Performance Nerves:** if you pick it, the last block becomes a "mock performance".
- **Session timer:** waits for you to press Next. It doesn't auto-advance, same as exhale.
- **Plan page memory:** it remembers your last genre and time, but not your challenges.
- **Genre and listening:** genre is optional. Without one, the listening pick comes from your first challenge.
- **Log:** the download is a plain `.txt` file, which is easy to read and keep.
- **Font:** Cormorant still loads from Google Fonts. I couldn't download it to host on the site without your approval. It can be done before launch, like on exhale.
- **The original single-file version** is in `v1-original/` and isn't part of the site.

## Known gaps
- Burgmüller Op. 100 No. 21 is a weak fit as the arpeggio study (Nagi flagged it). A Czerny arpeggio study is probably better once someone checks the score.
- The tempo-ladder starting numbers are sensible defaults, not from a source.
- Not yet tested on a real phone, in Safari, or by ear.
- A Chrome note: when you double-click the files, the browser console shows a harmless "manifest blocked" message. It disappears once the site is online.

## Next steps after launch
- ✅ GitHub Pages, share image, sitemap and robots.txt are done.
- Test on your phone: open the link, then Add to Home Screen, then airplane mode, then try the metronome.
- Optional:
  - a custom domain (README section 4)
  - host the font on the site
  - GoatCounter visit counter
  - Search Console (submit sitemap.xml)

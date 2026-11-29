# Piano Practice Coach

A free, private practice coach for pianists. It's plain HTML, CSS and JavaScript, with no build step, no accounts and no tracking (only anonymous visit counts; see Visit counter).

_Track: project development_

## 1. What's here

`LICENSE`: all rights reserved (see Copyright).

| Page | Folder | What it does |
|---|---|---|
| Home | `index.html` | Intro, four tiles, your streak |
| Practice plan | `plan/` | 3 questions → timed plan → guided session → save to log |
| Quick challenge | `quick/` | Random 2–10 min playing / listening / theory task with a timer |
| Metronome | `metronome/` | Tap tempo, subdivisions, accents, tempo ladder |
| Practice log | `log/` | Streak, last 7 days, history, add/delete, download as text |
| About / Privacy | `about/`, `privacy/` | About has **EDIT ME** spots for your story |

Shared files:
- `css/base.css` holds the colors (`:root`), the light theme, buttons, cards and animations.
- `css/pages.css` holds the page-specific styles.
- `js/main.js` has the shared helpers (`Coach.*`: storage, toast, chime, copy, keep-awake, fade-ins, theme toggle).
- `js/data.js` holds **all the coaching content**.
- `js/metronome-engine.js` (+ `tick-worker.js`) is the accurate click, used by the metronome page and the guided session.
- `js/log-store.js` is the practice log (browser storage only).
- `sw.js` and `manifest.webmanifest` handle offline mode and installing it as an app.
- `v1-original/` is the original single-file version, kept for reference. It isn't linked from the site.

## 2. Open it on your computer
Double-click `index.html`. Everything works, except offline/install mode, which needs a real web address.

## 3. Editing content
Everything lives in `js/data.js`:
- **New challenge:** add the name to `challengeOrder` **and** an entry in `challenges` with the same name (`tip`, `exercise`, and optionally `tempo`, `study`, `listen`).
- **New genre:** add it to `genreOrder` and `genres`.
- **Quick challenges:** add items to `quick.play`, `quick.listen` or `quick.theory`.
- **Plan timing:** edit `LAYOUT` at the top of `plan/plan.js`.

Copyright rule: write everything in your own words. Only recommend public-domain studies, and link to free IMSLP pages. See `project-development-piano-content-research.md`.

**If you add a new file, add it to `FILES` in `sw.js` and bump `VERSION`.**

## 4. Where it lives online
- **Live site:** https://chillnookstudio.github.io/piano-practice-coach/
- **Code:** https://github.com/chillnookstudio/piano-practice-coach (public)
- **Hosting:** GitHub Pages, from the `main` branch, root folder. It's free.
- **First published:** 2026-11-28. Moved to the Chill Nook Studio account on 2026-11-28; the old `oliviainaloha11-dev.github.io` address no longer works.
- **Not uploaded:** `v1-original/` (listed in `.gitignore`).

### Publishing an update
From this folder in Terminal:
```
git add -A
git commit -m "Describe the change"
git push
```
GitHub Pages rebuilds in about a minute. **If you changed or added a file, bump `VERSION` in `sw.js`** (for example `ppc-v2`), so phones that installed the app pick up the change.

### Google search
Google only reads the `robots.txt` at the top of the address, so the one that counts lives in the **studio homepage repo** (`chillnook-home/robots.txt`). That repo's `sitemap.xml` lists this site's pages too, and one Search Console property for `chillnookstudio.github.io` covers it. The `robots.txt` and `sitemap.xml` in this folder are harmless backups. **If you add a page here, also add it to `chillnook-home/sitemap.xml`.**

### Things that name the web address
If the address ever changes (for example, to a custom domain), update it in these places:
- the `canonical` and `og:` tags at the top of each page
- `robots.txt`
- `sitemap.xml`

### Custom domain (optional, later)
Same as exhale:
1. Buy the domain (Porkbun).
2. Add a `CNAME` file containing the domain.
3. Add GitHub's DNS records at Porkbun.
4. Turn on **Enforce HTTPS** in Settings → Pages.

After publishing, test it on your phone: install it ("Add to Home Screen"), turn on airplane mode, and try the metronome.

## Copyright
© 2026 Olivia · Chill Nook Studio. **All rights reserved.** See `LICENSE`.
- Every page footer shows the © line, linked to the studio homepage.
- The student chose this on purpose: no "ask to reuse" note and no open license. Don't add either unless they ask.

## Visit counter (GoatCounter)
- Anonymous visit counts, with no cookies and no personal data. Dashboard: https://chillnookstudio.goatcounter.com (one counter for the homepage, Feeling Compass and Piano Coach; exhale has its own).
- Files: `js/count.js` (GoatCounter's script, self-hosted, ISC license) and `js/count-setup.js` (our settings: "/plan/index.html" and "/plan/" count as one page; anything after "?" is dropped).
- The security lock (CSP) allows only `https://chillnookstudio.goatcounter.com` for this.
- To stop counting your own visits on a device, open the site with `#toggle-goatcounter` at the end of the address. Do it again to undo.
- Counting is switched off automatically on your own computer (localhost).

## 5. Update history
| Date | Version (`sw.js`) | What changed |
|---|---|---|
| 2026-11-28 | ppc-v1 | **Launch of 2.0**: plan with time question + guided session, quick challenges, metronome with tempo ladder, practice log, light mode, offline/install, verified content. Replaced the old April snapshot in this repo. |
| 2026-11-28 | ppc-v2 | Metronome page gets a proper main heading (accessibility). |
| 2026-11-28 | ppc-v3 | Added “how to download free from IMSLP” instructions next to score links (Quick + Plan) and on the About page. IMSLP's own “Purchase” buttons and wait screen made free public-domain scores look paid. |
| 2026-11-28 | ppc-v4 | **Moved to Chill Nook Studio.** The repo was transferred to `chillnookstudio`; the new address is chillnookstudio.github.io/piano-practice-coach/. Updated the share tags, sitemap and robots.txt. |
| 2026-11-28 | ppc-v4 | README: explains that search setup (robots.txt, sitemap, Search Console) is handled by the studio homepage. No site files changed. |
| 2026-11-28 | ppc-v5 | Every page footer now ends with "© 2026 Olivia · Chill Nook Studio. All rights reserved." (linked to the studio). Added an all-rights-reserved `LICENSE`. |
| 2026-11-28 | ppc-v6 | Added the studio-wide anonymous visit counter (GoatCounter `chillnookstudio`): `js/count.js` + `js/count-setup.js` on all 7 pages, both added to the offline FILES list. The CSP now allows only that counter. The privacy page has a new "Anonymous visit counts" section, and "no trackers" was removed from the wording. |

_Add a row every time you publish an update._

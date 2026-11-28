# Piano Practice Coach: Content Research Brief

**Track:** project development
**Agent:** Nagi (Senior Researcher)
**Date:** 2026-11-28
**Verification tier:** Full
**Data file:** `/private/tmp/claude-501/-Users-oliviating-Desktop-claude-feeling-compass/ea6d4363-92a8-468b-86d6-ef0a8a44b242/scratchpad/piano-content.json` (validated with `python -I -c "import json; json.load(open(path))"`)

## Summary

I checked all 21 challenge tips and exercises and all 9 genre fun facts from the original `piano-practice-coach.html` (now in `v1-original/`). 12 tips are unchanged and 9 are revised. All 9 fun facts are revised: 4 were wrong or couldn't be verified and were replaced, and 5 needed smaller corrections or softening. Each challenge now has a metronome ladder (or `null` where tempo-building doesn't help), one public-domain study with a verified IMSLP work page, and one listening challenge with a YouTube search link. Each genre has a verified fact with citations, two listening suggestions and one theory pointer. There are also 8 warm-ups and 45 quick challenges (15 play, 15 listen, 15 theory). All wording is original. Known gaps: no human piano teacher has reviewed the material, I didn't read the scores themselves to check every bar-level claim about a study, and two genre facts depend partly on the musician's own account (marked in the text).

## Challenges: what was kept and revised

**Kept (12):** Technique, Leaps, Octaves, Articulation, Hand Coordination, Musical Expression, Phrasing, Dynamics, Slow Pieces Sounding Repetitive, Memorization, Stamina, Performance Nerves. These match mainstream teaching: slow practice, isolating the hard spot, exaggerating contrasts, practicing hands separately, singing phrases, imagery, short memory chunks, regular breaks, and building up performing in low-stakes settings.

**Revised (9):**

| Challenge | Why |
|---|---|
| Finger Independence | The tip described balancing loud and soft between the hands (that's voicing). The held-note exercise now says to rest fingers lightly, keep it short, and stop if it hurts, because the 4th finger strains easily. |
| Fast Scale Passages | The explanation of why dotted rhythms work ("uneven muscle patterns even out") isn't how teachers describe it. Now it says each rhythm trains control of different note pairs. |
| Arpeggios | The tip used a "rotation" image and said tension "almost always lives in the wrist." Modern teaching focuses on the arm moving sideways with a level wrist. |
| Voicing Melody | The "play the accompaniment with only your index finger" exercise isn't a standard method. Replaced with the usual approach: exaggerate the loud/soft contrast or play the accompaniment silently, then narrow the gap. |
| Rhythm | "Usually reading problems" became "often counting problems," and counting subdivisions aloud was added. |
| Rubato | "Every slowing must be paid back" was presented as a rule. Historically it is only one teaching image, so it was softened. |
| Pedaling | The timing was vague. It now describes standard legato (syncopated) pedaling: change the pedal just after the new chord sounds. |
| Tension | Added a line: pain, numbness or tingling that keeps coming back means stop and get help. |
| Accuracy | "Never play through" was refined: stop while fixing errors, but do non-stop run-throughs before a performance. |

## Fun-fact corrections

| Genre | Problem | Fix |
|---|---|---|
| Baroque (Bach) | "Demonstrated equal temperament" is outdated: scholars now favor an unequal well temperament. "Hear once, reproduce from memory" has no source for Bach (it echoes the Mozart/Allegri story). | Bach wrote the Well-Tempered Clavier title page for young learners, and in 1705 he walked more than 400 km to Lübeck to hear Buxtehude. |
| Classical (Mozart) | The headaches from out-of-tune instruments claim has no reliable source. "Bologna Philharmonic Society" is the wrong name. The age-requirement claim couldn't be verified. | Kept K. 16 at age 8 (1764). Kept admission to the Accademia Filarmonica at 14 (1770). Removed the rest. |
| Romantic (Chopin) | "Fewer than 30" is too exact, and "candlelit salons" is an embellishment. | "About 30 public concerts", a preference for salons, and he reportedly found large crowds unnerving. |
| Impressionist (Debussy) | True, but vague ("without his consent"). | Added the 1887 Académie critique and the 1908 letter to Durand. |
| Jazz (Bill Evans) | No reliable source for the two-bar-practice-session story. "Virtually every pianist" is overstated. | Replaced: he played on Kind of Blue (1959) and wrote its liner notes comparing improvisation to Japanese brush painting. |
| Film (John Williams) | **Factually wrong:** nominated in *seven* decades, not six. | 54 nominations, the most of any living person, and the only person nominated in seven decades. The Juilliard and jazz/studio pianist background was kept. |
| Pop (Elton John) | The "single listen" story is family lore. "Primary school" is wrong, since he was 11. | Now "said to" have played by ear at about 3, plus the age-11 junior scholarship with Saturday-morning study (confirmed by the Royal Academy of Music). |
| Minimalism (Philip Glass) | "Licensed plumber" is unverified. The claim that Hughes had just written a scathing review has no source. | Plumber and cab driver into his 40s (cab work 1973–78), still driving a cab on his 41st birthday (Time), and the dishwasher story is marked as his own account. |
| Contemporary (Yuja Wang) | The "mental keyboard" quote and memorizing concertos in days couldn't be found in any interview. | Studied at Curtis with Graffman, replaced Argerich with the Boston Symphony in 2007, and premiered John Adams's concerto written for her in 2019. |

## Copyright approach

- All tips, exercises, "why", "notice" and "how" text is my own wording. Only work titles, opus numbers and short movement names are quoted.
- Every study or exercise work recommended is public domain in the US: each composer died more than 100 years ago and each work was first published before 1930. Publication dates were checked on IMSLP where available (for example Hanon 1873, Burgmüller Op. 100 in 1851, Czerny Op. 821 in 1852, Heller Op. 47 in 1849, Schumann Op. 68 in 1849).
- **Caveat for the site:** modern *editions* of public-domain works (new fingerings, editorial notes, engraving) can be copyrighted. Link to IMSLP work pages, where users can choose public-domain scans. Don't host or copy edition PDFs on the site.
- Listening pieces don't need to be public domain, because we only link to a YouTube **search**: Adams, Ligeti, Glass, Williams, Hisaishi, Evans, Elton John and Billy Joel are all under copyright. The site never reproduces their music. **Don't** add sheet music, lyrics or chord charts for those.
- I left out Isidor Philipp (died 1958) on purpose. His early method books may be public domain in the US because of their publication date, but this keeps to the "composer long dead" rule. I left out Kabalevsky and Bartók too.

## Public-domain works used (IMSLP work pages, all returned HTTP 200 on 2026-11-28)

- Hanon, The Virtuoso Pianist: https://imslp.org/wiki/The_Virtuoso_Pianist_(Hanon,_Charles-Louis)
- Burgmüller, 25 Études Op. 100: https://imslp.org/wiki/25_%C3%89tudes_faciles_et_progressives,_Op.100_(Burgm%C3%BCller,_Friedrich)
- Czerny, School of Velocity Op. 299: https://imslp.org/wiki/Die_Schule_der_Gel%C3%A4ufigkeit,_Op.299_(Czerny,_Carl)
- Czerny, 160 Eight-Measure Exercises Op. 821: https://imslp.org/wiki/160_Kurze_%C3%9Cbungen,_Op.821_(Czerny,_Carl)
- Czerny, The Five Fingers Op. 777: https://imslp.org/wiki/Les_cinq_doigts,_Op.777_(Czerny,_Carl)
- Czerny, School of Legato and Staccato Op. 335: https://imslp.org/wiki/Die_Schule_des_Legato_und_Staccato,_Op.335_(Czerny,_Carl)
- Bach, Inventions and Sinfonias: https://imslp.org/wiki/Inventions_and_Sinfonias,_BWV_772-801_(Bach,_Johann_Sebastian)
- Bach, 5 Little Preludes BWV 939–943: https://imslp.org/wiki/5_Kleine_Pr%C3%A4ludien,_BWV_939-943_(Bach,_Johann_Sebastian)
- Bach (attrib. Petzold), Minuet in G BWV Anh. 114: https://imslp.org/wiki/Minuet_in_G_major,_BWV_Anh.114_(Bach,_Johann_Sebastian)
- Bach, Well-Tempered Clavier I: https://imslp.org/wiki/Das_wohltemperierte_Klavier_I,_BWV_846-869_(Bach,_Johann_Sebastian)
- Clementi, Sonatinas Op. 36: https://imslp.org/wiki/6_Sonatinas,_Op.36_(Clementi,_Muzio)
- Kullak, School of Octave Playing Op. 48: https://imslp.org/wiki/Die_Schule_des_Octavenspiels,_Op.48_(Kullak,_Theodor)
- Heller, 25 Études mélodiques Op. 45: https://imslp.org/wiki/25_Etudes_m%C3%A9lodiques,_Op.45_(Heller,_Stephen)
- Heller, 25 Études Op. 47 (rhythm and expression): https://imslp.org/wiki/25_Etudes,_Op.47_(Heller,_Stephen)
- Duvernoy, École primaire Op. 176: https://imslp.org/wiki/%C3%89cole_primaire,_Op.176_(Duvernoy,_Jean-Baptiste)
- Brahms, 51 Exercises WoO 6: https://imslp.org/wiki/51_Exercises,_WoO_6_(Brahms,_Johannes)
- Schumann, Album for the Young Op. 68: https://imslp.org/wiki/Album_f%C3%BCr_die_Jugend,_Op.68_(Schumann,_Robert)
- Schumann, Kinderszenen Op. 15: https://imslp.org/wiki/Kinderszenen,_Op.15_(Schumann,_Robert)
- Chopin, Preludes Op. 28: https://imslp.org/wiki/Preludes,_Op.28_(Chopin,_Fr%C3%A9d%C3%A9ric)
- Chopin, Études Op. 10: https://imslp.org/wiki/%C3%89tudes,_Op.10_(Chopin,_Fr%C3%A9d%C3%A9ric)
- Satie, 3 Gymnopédies: https://imslp.org/wiki/3_Gymnop%C3%A9dies_(Satie,_Erik)
- Joplin, The Entertainer: https://imslp.org/wiki/The_Entertainer_(Joplin,_Scott)
- Mozart, Sonata K. 545: https://imslp.org/wiki/Piano_Sonata_No.16_in_C_major,_K.545_(Mozart,_Wolfgang_Amadeus)
- Tchaikovsky, Album for the Young Op. 39: https://imslp.org/wiki/Children's_Album,_Op.39_(Tchaikovsky,_Pyotr)

## Sources (beyond IMSLP)

- Bach: https://en.wikipedia.org/wiki/The_Well-Tempered_Clavier, https://en.wikipedia.org/wiki/Dieterich_Buxtehude
- Mozart: https://en.wikipedia.org/wiki/Symphony_No._1_(Mozart), https://en.wikipedia.org/wiki/Wolfgang_Amadeus_Mozart, https://www.britannica.com/biography/Wolfgang-Amadeus-Mozart/The-Italian-tours
- Chopin: https://interlude.hk/why-did-chopin-only-give-around-30-public-concerts/, https://www.newworldencyclopedia.org/entry/Frédéric_Chopin
- Debussy: https://en.wikipedia.org/wiki/Impressionism_in_music, https://www.hollywoodbowl.com/musicdb/pieces/2981/printemps
- Bill Evans: https://en.wikipedia.org/wiki/Bill_Evans, https://en.wikipedia.org/wiki/Kind_of_Blue, https://www.sfjazz.org/onthecorner/bill-evans-kind-blue-liner-notes
- John Williams: https://en.wikipedia.org/wiki/John_Williams, https://www.guinnessworldrecords.com/world-records/most-oscar-nominations-living-person
- Elton John: https://www.ram.ac.uk/profile/elton-john
- Philip Glass: https://en.wikipedia.org/wiki/Philip_Glass, https://content.time.com/time/subscriber/article/0,33009,957771,00.html, https://www.honest-broker.com/p/the-blue-collar-jobs-of-philip-glass
- Yuja Wang: https://www.curtis.edu/person/yuja-wang/, https://en.wikipedia.org/wiki/Yuja_Wang, https://en.wikipedia.org/wiki/Must_the_Devil_Have_All_the_Good_Tunes%3F
- Pedagogy: https://practisingthepiano.com/on-dotted-rhythms/ (Graham Fitch), https://hub.yamaha.com/music-educators/instruments/piano/piano-pedagogy-pedaling, https://en.wikipedia.org/wiki/Tempo_rubato
- Health: https://www.bapam.org.uk/, https://sites.music.mcgill.ca/mpbs/practicing-and-playing-related-injuries-in-pianists-is-there-a-link
- Performance psychology: https://bulletproofmusician.com/

## Confidence ratings

| Section | Rating | Notes |
|---|---|---|
| Fun facts (Bach, Mozart, Williams, Yuja Wang, Debussy) | High | Each is backed by two or more consistent sources. |
| Fun facts (Chopin, Elton John, Glass, Evans) | Medium-high | "About 30" is an estimate. The by-ear story and the dishwasher story rely on the musicians' own accounts and are worded that way. |
| Challenge tips and exercises | High (kept), medium-high (revised) | Mainstream practice. No teacher has reviewed them yet. |
| Study assignments | Medium-high | The works and IMSLP pages are verified. Each "why" relies on my knowledge of the piece rather than a bar-by-bar score check. Burgmüller No. 21 for arpeggios is the weakest fit (its broken chords are shared between the hands rather than needing thumb-under crossings). **Low-medium.** |
| Metronome ladders | Medium | Reasonable starting numbers, not taken from any source. Users should treat them as defaults. |
| Listening suggestions | High | Well-known recordings. Search links won't break if videos are taken down. |
| Warm-ups and quick challenges | High | Standard practice. |

## Gap analysis

1. **Teacher review:** a real piano teacher should look over the 9 revised tips and the study levels before launch.
2. **Score-level checks:** I confirmed movement titles on IMSLP (Burgmüller, Heller, Schumann, Czerny Op. 299) but didn't read the music itself.
3. **Arpeggio study:** a better thumb-under arpeggio study could replace Burgmüller No. 21, for example an arpeggio number from Czerny Op. 299 or Op. 636 once someone has checked the score.
4. **The level field has three values only.** There is no true beginner level. Beginner versions are in each challenge's `level_note`.
5. **YouTube searches** can show paid lessons or ads at the top. That's acceptable but worth knowing.
6. **Health disclaimer:** the site should say on a page that its advice is not medical advice. The Tension tip mentions this in text only.

## Beginner and advanced flags

- Every challenge has a `level_note` field in the JSON (an extra field the site can ignore) with the easier or harder version.
- Beginners should skip: held-note independence drills, sustained octaves (if they can't reach an octave comfortably), and Chopin études (listening only).
- Advanced students: Brahms 51 Exercises, Czerny Op. 299 and Op. 740, Kullak Op. 48 and Chopin Op. 10 are flagged as next steps.

## Verification (Full tier)

- **Accuracy:** I checked every fun-fact claim against at least two sources, including raw Wikipedia text pulled through its API. I confirmed composer death dates and first-publication years for the public-domain status.
- **Links:** every IMSLP and source URL in the JSON was requested with curl. All 30 unique study and source URLs returned HTTP 200. Britannica, SFJazz and Musopen block automated requests (403), but search results confirmed those pages exist.
- **JSON:** the file parsed cleanly. Counts: 21 challenges (12 kept, 9 revised), 9 genres (all revised), 8 warm-ups, and 15 each of play, listen and theory.
- **Gaps found and fixed:** the "six decades" error, three unverifiable anecdotes, the equal-temperament claim, and incorrect IMSLP titles (several first-guess URLs returned 404 and were replaced with verified titles).
- **Before → after:** 4 fun facts were inaccurate or unverifiable → 0 claims remain without a source. 21 challenges had no studies, tempo ladders or listening → 21 complete entries.
- No website files were edited.

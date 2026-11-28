/* =========================================================
   data.js: all the coaching content
   ---------------------------------------------------------
   challenges   tip, exercise, tempo ladder, public-domain study, listening
   genres       composer fact, listening ideas, theory pointer
   warmups      used at the start of every plan
   quick        random challenges (play / listen / theory)
   motivations  "A note for you" messages (one picked at random)

   To add a challenge: add its name to challengeOrder AND an entry
   in challenges with the same name. Same idea for genres.
   Sources and verification notes: project-development-piano-content-research.md
   ========================================================= */
window.PPC_DATA = {
 "challengeOrder": [
  "Technique",
  "Finger Independence",
  "Fast Scale Passages",
  "Arpeggios",
  "Leaps",
  "Octaves",
  "Voicing Melody Over Accompaniment",
  "Rhythm",
  "Rubato",
  "Pedaling",
  "Articulation",
  "Hand Coordination",
  "Tension",
  "Musical Expression",
  "Phrasing",
  "Dynamics",
  "Slow Pieces Sounding Repetitive",
  "Memorization",
  "Accuracy",
  "Stamina",
  "Performance Nerves"
 ],
 "challenges": {
  "Technique": {
   "tip": "Practice slowly with full attention to every finger motion. Use a metronome at 60–70% of your target tempo and prioritize evenness of tone over speed — speed is a byproduct of clarity, not a goal in itself.",
   "exercise": "Play any scale hands separately at ♩ = 60, listening for perfectly even tone between fingers. Increase by 5 BPM each day only when every note sounds equal.",
   "tempo": {
    "start": 60,
    "step": 4,
    "note": "Play the scale in sixteenths (4 per click). After two clean repetitions in a row, move up one step. If a note gets uneven, drop back two steps and finish there for the day."
   },
   "study": {
    "work": "Burgmüller Op. 100, No. 2 (L'arabesque)",
    "level": "early-intermediate",
    "why": "Quick five-note figures passed between hands reveal any uneven finger instantly, and the piece is short enough to polish in a week.",
    "imslp": "https://imslp.org/wiki/25_%C3%89tudes_faciles_et_progressives,_Op.100_(Burgm%C3%BCller,_Friedrich)"
   },
   "listen": {
    "piece": "Mozart: Piano Sonata in C major, K. 545, 1st movement",
    "performer": "Mitsuko Uchida",
    "notice": "Listen to the long scale runs: every note is equally clear and none sticks out, even at a quick tempo. That evenness is the goal of slow scale work.",
    "search": "https://www.youtube.com/results?search_query=Mozart+Sonata+K+545+first+movement+Mitsuko+Uchida"
   }
  },
  "Finger Independence": {
   "tip": "Finger independence means each finger can move and control its own sound without the others tensing or twitching along. It grows from slow, isolated work where you watch for 'sympathetic' movement in the resting fingers.",
   "exercise": "Rest fingers 1, 2 and 3 lightly on their keys (just enough to keep them down — no pressing) and slowly alternate 4 and 5 for about a minute. Then swap: rest 3–5, move 1 and 2. Stop at once if anything aches; this should feel easy, not strained.",
   "tempo": {
    "start": 50,
    "step": 4,
    "note": "Alternate the moving fingers in eighth notes. Raise the tempo only when the resting fingers stay completely still for a full minute. Keep it under about 90; this is a control drill, not a speed drill."
   },
   "study": {
    "work": "Hanon, The Virtuoso Pianist, Part I, Nos. 1–5",
    "level": "early-intermediate",
    "why": "Hanon wrote Part I for agility, independence and evenness of all five fingers; the patterns repeat, so you can watch your hand instead of the page.",
    "imslp": "https://imslp.org/wiki/The_Virtuoso_Pianist_(Hanon,_Charles-Louis)"
   },
   "listen": {
    "piece": "Chopin: Étude Op. 10, No. 2 in A minor",
    "performer": "Maurizio Pollini",
    "notice": "The chromatic line runs on the weak fingers 3–4–5 while the same hand plays light chords. Notice how the line stays smooth and separate from the chords.",
    "search": "https://www.youtube.com/results?search_query=Chopin+Etude+Op+10+No+2+Pollini"
   }
  },
  "Fast Scale Passages": {
   "tip": "Speed comes from clarity. If any note blurs, slow down. Practice in rhythms (long-short, then short-long): each rhythm makes you control a different pair of notes and practice moving quickly between them, so the straight version comes out more even.",
   "exercise": "Take the scale passage from your piece. Break it into groups of 4 notes with a tiny rest between groups. Play until each group is crystal clear, then gradually remove the rests.",
   "tempo": {
    "start": 60,
    "step": 4,
    "note": "Play four notes per click. Each time you get two clean repetitions in a row, add one step. At your target tempo, swap the groups-with-rests for one unbroken run."
   },
   "study": {
    "work": "Clementi Sonatina Op. 36, No. 1, 1st movement",
    "level": "early-intermediate",
    "why": "Short C-major scale runs over a simple left hand, so you can bring scales up to tempo inside real music.",
    "imslp": "https://imslp.org/wiki/6_Sonatinas,_Op.36_(Clementi,_Muzio)"
   },
   "listen": {
    "piece": "Chopin: Étude Op. 25, No. 11 ('Winter Wind')",
    "performer": "any",
    "notice": "Listen to the right-hand runs: very fast, yet every group lands clearly on the beat. Notice how the pianist shapes each run like a wave rather than a flat stream.",
    "search": "https://www.youtube.com/results?search_query=Chopin+Winter+Wind+Etude+Op+25+No+11"
   }
  },
  "Arpeggios": {
   "tip": "In arpeggios the whole arm travels sideways with the hand, so the thumb only has a short way to go. Keep your wrist level and moving smoothly along the keyboard. Don't twist it or let the elbow flap out at each crossing, which is where tension usually builds.",
   "exercise": "Isolate just the thumb-crossing moment: play one note, move the thumb under silently, pause, then land on the next note. Repeat until the crossing is noiseless and smooth before adding speed.",
   "tempo": {
    "start": 50,
    "step": 4,
    "note": "Play four notes per click, two octaves, hands separately. Go up a step after two smooth repetitions. Stop raising the tempo once you notice the elbow jerking at the crossing."
   },
   "study": {
    "work": "Burgmüller Op. 100, No. 21 (Harmonie des anges)",
    "level": "intermediate",
    "why": "The flowing broken chords shared between the hands train smooth arm travel and even arpeggio tone at a manageable level.",
    "imslp": "https://imslp.org/wiki/25_%C3%89tudes_faciles_et_progressives,_Op.100_(Burgm%C3%BCller,_Friedrich)"
   },
   "listen": {
    "piece": "Chopin: Étude Op. 10, No. 1 in C major",
    "performer": "any",
    "notice": "The right hand sweeps across huge arpeggios over a slow bass melody. Watch a video and notice how the arm glides sideways instead of the hand stretching.",
    "search": "https://www.youtube.com/results?search_query=Chopin+Etude+Op+10+No+1"
   }
  },
  "Leaps": {
   "tip": "Your eyes should lead your hands — look at where you are going before your hand gets there. The hand should fly to the destination rather than search for it mid-air. Confidence comes from repetition of just the leap itself.",
   "exercise": "Isolate only the leap — skip everything in between. Play departure note, lift, land on arrival note. Repeat 20 times. Aim for consistent placement before reinserting into context.",
   "tempo": {
    "start": 60,
    "step": 6,
    "note": "One leap per click (departure on the beat, arrival on the next beat). Go up a step after three accurate landings in a row. Move fast and early even when the tempo is slow."
   },
   "study": {
    "work": "Joplin: The Entertainer (left hand alone)",
    "level": "intermediate",
    "why": "The ragtime left hand jumps between a low bass note and a mid-range chord on every beat, which makes it a classic leap drill.",
    "imslp": "https://imslp.org/wiki/The_Entertainer_(Joplin,_Scott)"
   },
   "listen": {
    "piece": "Liszt: La Campanella (Grandes études de Paganini, No. 3)",
    "performer": "any",
    "notice": "Watch a video of the right hand jumping more than an octave to the high 'bell' note again and again. Notice how the hand gets there early and then plays, instead of arriving just in time.",
    "search": "https://www.youtube.com/results?search_query=Liszt+La+Campanella+piano"
   }
  },
  "Octaves": {
   "tip": "Tension in octaves almost always comes from gripping. Keep your wrist loose and slightly springy — imagine your arm dropping its weight into the keys rather than your hand squeezing them. Short bursts are safer than long runs.",
   "exercise": "Play 8 octaves, then immediately drop your arm, shake it out, and notice where tension built. Address that spot's technique before continuing. Build to longer sequences only after tension disappears.",
   "tempo": {
    "start": 60,
    "step": 4,
    "note": "Play repeated or scale-wise octaves in eighth notes, bursts of 8. Go up a step only if your arm feels as loose after the burst as before it."
   },
   "study": {
    "work": "Kullak, School of Octave Playing, Op. 48, Book 1 (opening exercises)",
    "level": "intermediate",
    "why": "A whole method built around wrist octaves that starts with short, simple patterns and adds length gradually.",
    "imslp": "https://imslp.org/wiki/Die_Schule_des_Octavenspiels,_Op.48_(Kullak,_Theodor)"
   },
   "listen": {
    "piece": "Chopin: Polonaise in A-flat major, Op. 53 (middle section)",
    "performer": "Arthur Rubinstein",
    "notice": "In the middle section the left hand plays long runs of fast repeated octaves. Notice the drive and the steady pulse, with no sense of strain.",
    "search": "https://www.youtube.com/results?search_query=Chopin+Polonaise+Op+53+Rubinstein"
   }
  },
  "Voicing Melody Over Accompaniment": {
   "tip": "The accompaniment should sit quietly under the melody, supporting it without competing. Practice the accompaniment so softly, so many times, that soft becomes its automatic level. Then the melody can sing without you fighting the other hand.",
   "exercise": "Exaggerate first: play the melody forte and the accompaniment as softly as you possibly can (even silently, just touching the keys). Then narrow the gap until it sounds natural and the melody still clearly leads.",
   "tempo": null,
   "study": {
    "work": "Schumann: Album for the Young, Op. 68, No. 1 (Melodie)",
    "level": "early-intermediate",
    "why": "A simple singing tune over a gentle accompaniment: the cleanest beginner test of melody-over-accompaniment balance.",
    "imslp": "https://imslp.org/wiki/Album_f%C3%BCr_die_Jugend,_Op.68_(Schumann,_Robert)"
   },
   "listen": {
    "piece": "Liszt: Liebestraum No. 3",
    "performer": "any",
    "notice": "The melody passes between the hands and is surrounded by arpeggios, yet it always floats on top. Listen for which notes are loudest at each moment.",
    "search": "https://www.youtube.com/results?search_query=Liszt+Liebestraum+No+3+piano"
   }
  },
  "Rhythm": {
   "tip": "Rhythm problems are often counting problems. If you can't clap a rhythm accurately away from the piano, you won't play it accurately at the piano. Count the smallest subdivision aloud and get the rhythm right before adding pitch.",
   "exercise": "Clap or tap your problem rhythm on a table with a metronome while counting the subdivisions aloud ('1-and-2-and' or '1-e-and-a'). Accent different beats on purpose (beat 1, then 2, then 3), then take the rhythm back to the keys.",
   "tempo": {
    "start": 60,
    "step": 4,
    "note": "Set the click to the subdivision (eighths), not the beat. Raise it after two correct claps. When it gets fast, switch the click to quarter notes and keep counting the subdivisions in your head."
   },
   "study": {
    "work": "Heller: 25 Études, Op. 47 (studies for rhythm and expression), No. 1",
    "level": "intermediate",
    "why": "Heller titled this set as studies to develop a feeling for rhythm and expression: short Romantic pieces with clear rhythmic patterns.",
    "imslp": "https://imslp.org/wiki/25_Etudes,_Op.47_(Heller,_Stephen)"
   },
   "listen": {
    "piece": "Joplin: The Entertainer",
    "performer": "any",
    "notice": "The left hand stays rock-steady on the beat while the right-hand melody is syncopated against it. Tap the beat along with the recording and feel where the melody pulls against it.",
    "search": "https://www.youtube.com/results?search_query=Scott+Joplin+The+Entertainer+piano"
   }
  },
  "Rubato": {
   "tip": "Rubato should sound natural and follow the shape of the phrase and the harmony, never random. A slight hold at a phrase peak is often balanced by moving forward elsewhere, though this isn't a strict pay-it-back rule. Record yourself and listen as an audience member.",
   "exercise": "First, master the passage with a strict metronome — notes and fingering must be automatic. Only then allow flexibility. You can only bend time expressively after you own it technically.",
   "tempo": null,
   "study": {
    "work": "Schumann: Kinderszenen, Op. 15, No. 7 (Träumerei)",
    "level": "intermediate",
    "why": "A short, slow piece where every phrase rises and falls. Gentle rubato is almost required, and the notes are easy enough that you can focus on timing.",
    "imslp": "https://imslp.org/wiki/Kinderszenen,_Op.15_(Schumann,_Robert)"
   },
   "listen": {
    "piece": "Chopin: Nocturne in E-flat major, Op. 9, No. 2",
    "performer": "Arthur Rubinstein (then compare any second pianist)",
    "notice": "Compare two recordings. Notice where each pianist lingers and where they move on, and whether the left hand stays steady while the melody bends.",
    "search": "https://www.youtube.com/results?search_query=Chopin+Nocturne+Op+9+No+2+Rubinstein"
   }
  },
  "Pedaling": {
   "tip": "Practice entirely without pedal first. Pedal hides mistakes and delays your ear from hearing what is actually happening under your fingers. Add it only after the passage is clean.",
   "exercise": "Use legato (syncopated) pedaling. Play the new chord, then lift the pedal and press it again right after, while your fingers still hold the keys. Practice slow chord progressions this way, listening for no gaps and no blur between harmonies.",
   "tempo": null,
   "study": {
    "work": "Chopin: Prelude Op. 28, No. 4 in E minor",
    "level": "intermediate",
    "why": "The left-hand chords shift by one note at a time, so every pedal change has to be clean or the harmonies smear. It's a famous short study in listening while pedaling.",
    "imslp": "https://imslp.org/wiki/Preludes,_Op.28_(Chopin,_Fr%C3%A9d%C3%A9ric)"
   },
   "listen": {
    "piece": "Debussy: Clair de lune (Suite bergamasque)",
    "performer": "any",
    "notice": "The pedal blends the sound into a soft haze without ever turning muddy. Listen for the moments when the harmony changes and the old sound is cleared away.",
    "search": "https://www.youtube.com/results?search_query=Debussy+Clair+de+lune+piano"
   }
  },
  "Articulation": {
   "tip": "Exaggerate contrasts first: play very legato, then very staccato, then settle into the composer's written marking. Differences that feel overdone in the practice room often read as just right in performance.",
   "exercise": "Take a short phrase and play it four different ways in a row: full legato, staccato, portato, then as marked. Compare how each feels under your hand and sounds to your ear.",
   "tempo": {
    "start": 72,
    "step": 6,
    "note": "Use the same tempo for all four versions. Raise it only when legato and staccato still sound clearly different, because the contrast usually disappears first as tempo goes up."
   },
   "study": {
    "work": "Schumann: Album for the Young, Op. 68, No. 2 (Soldatenmarsch)",
    "level": "early-intermediate",
    "why": "Crisp staccato chords and dotted rhythms side by side with legato markings make the articulation choices impossible to ignore.",
    "imslp": "https://imslp.org/wiki/Album_f%C3%BCr_die_Jugend,_Op.68_(Schumann,_Robert)"
   },
   "listen": {
    "piece": "Mozart: Piano Sonata in A major, K. 331, 3rd movement (Rondo alla turca)",
    "performer": "any",
    "notice": "Listen for the mix of short, detached notes and smooth slurs. The contrast is what makes it sparkle.",
    "search": "https://www.youtube.com/results?search_query=Mozart+Rondo+alla+turca+K+331+piano"
   }
  },
  "Hand Coordination": {
   "tip": "Each hand must be automatic before you layer them together. If you have to think about one hand, the other will suffer. The goal is for each hand to run on muscle memory, freeing your attention for the combination.",
   "exercise": "Play the right hand while tapping (not playing) the left hand's rhythm on your knee — and vice versa. This builds coordination without the full complexity of both hands on the keys.",
   "tempo": {
    "start": 50,
    "step": 4,
    "note": "Hands together, one or two bars at a time. Go up a step after two clean repetitions. If one hand falls apart, return to hands separately at that tempo."
   },
   "study": {
    "work": "Bach: Two-Part Invention No. 8 in F major, BWV 779",
    "level": "intermediate",
    "why": "The hands chase each other in close imitation, so each hand has to be truly independent while fitting tightly with the other.",
    "imslp": "https://imslp.org/wiki/Inventions_and_Sinfonias,_BWV_772-801_(Bach,_Johann_Sebastian)"
   },
   "listen": {
    "piece": "Bach: Invention No. 8 in F major",
    "performer": "Glenn Gould (or any)",
    "notice": "Follow only the left hand for one listen, then only the right. Notice how the hands take turns leading.",
    "search": "https://www.youtube.com/results?search_query=Bach+Invention+8+F+major+Glenn+Gould"
   }
  },
  "Tension": {
   "tip": "Tension is almost always a sign that the tempo is too fast or the technique isn't working. Every 10 minutes, stop, drop both arms to your sides and shake them out gently. Notice which part of your hand or arm tightens first. Pain, numbness or tingling that keeps coming back is a signal to stop and tell a teacher or doctor, not something to play through.",
   "exercise": "Record yourself and watch your shoulders and wrists on playback. Drop your shoulders consciously every 30 seconds while you practice. Check bench height — your hips should be at or slightly above knee level.",
   "tempo": null,
   "study": {
    "work": "Czerny: Les cinq doigts (The Five Fingers), Op. 777, No. 1",
    "level": "early-intermediate",
    "why": "The hand stays in one five-finger position, so all your attention can go to staying relaxed instead of to note-finding.",
    "imslp": "https://imslp.org/wiki/Les_cinq_doigts,_Op.777_(Czerny,_Carl)"
   },
   "listen": {
    "piece": "Schubert: Impromptu in G-flat major, D. 899, No. 3",
    "performer": "any (watch a video)",
    "notice": "Watch the pianist's shoulders, wrists and face during long flowing passages. Relaxed players look almost still above the hands.",
    "search": "https://www.youtube.com/results?search_query=Schubert+Impromptu+G+flat+D+899+No+3"
   }
  },
  "Musical Expression": {
   "tip": "Vague playing comes from vague thinking. Ask yourself: what is this piece about? Assign a specific emotion or visual image to each section. The more specific your internal idea, the more expressive your sound will be.",
   "exercise": "Listen to three recordings of your piece. Write one word per section describing each performer's interpretive choice (e.g., 'urgent,' 'tender,' 'distant'). Then decide your own word for each section and play toward it.",
   "tempo": null,
   "study": {
    "work": "Heller: 25 Études mélodiques, Op. 45, No. 2 (L'avalanche)",
    "level": "intermediate",
    "why": "A short character piece with a clear dramatic image built in, which makes it ideal for practicing playing toward a picture.",
    "imslp": "https://imslp.org/wiki/25_Etudes_m%C3%A9lodiques,_Op.45_(Heller,_Stephen)"
   },
   "listen": {
    "piece": "Schumann: Kinderszenen, Op. 15 (complete)",
    "performer": "Martha Argerich (or any)",
    "notice": "Each tiny piece has its own character and title. Before reading the title, guess what scene each one describes.",
    "search": "https://www.youtube.com/results?search_query=Schumann+Kinderszenen+complete+piano"
   }
  },
  "Phrasing": {
   "tip": "Every phrase has a peak — the note toward which everything leans. Find it, mark it in your score, and shape your dynamics and timing to build into and release from that single point. Without a peak, phrases float aimlessly.",
   "exercise": "Play through your phrase and sing the melody simultaneously. Notice where your voice naturally rises in intensity — that is usually your phrase peak. Let the piano mirror what your voice does naturally.",
   "tempo": null,
   "study": {
    "work": "Bach (attrib. Petzold): Minuet in G major, BWV Anh. 114",
    "level": "early-intermediate",
    "why": "Clear four-bar phrases in pairs, like question and answer. It's the perfect place to practice finding a peak and shaping toward it.",
    "imslp": "https://imslp.org/wiki/Minuet_in_G_major,_BWV_Anh.114_(Bach,_Johann_Sebastian)"
   },
   "listen": {
    "piece": "Chopin: Prelude Op. 28, No. 7 in A major",
    "performer": "any",
    "notice": "This tiny prelude is made of short, matching phrases. Listen for the high point of each one and how the pianist lets it relax afterward.",
    "search": "https://www.youtube.com/results?search_query=Chopin+Prelude+Op+28+No+7"
   }
  },
  "Dynamics": {
   "tip": "Soft playing requires more control, not less. Pianissimo is one of the hardest skills in piano playing. Practice your full range every day so the extremes feel natural and available to you.",
   "exercise": "Play a scale from ppp to fff (crescendo ascending) and back to ppp (diminuendo descending). Make each dynamic step gradual and intentional. Every note should be a different shade from the one before.",
   "tempo": null,
   "study": {
    "work": "Chopin: Prelude Op. 28, No. 20 in C minor",
    "level": "intermediate",
    "why": "Only 13 bars of chords, but it falls from loud to very soft in steps, which trains a controlled range of dynamic levels.",
    "imslp": "https://imslp.org/wiki/Preludes,_Op.28_(Chopin,_Fr%C3%A9d%C3%A9ric)"
   },
   "listen": {
    "piece": "Chopin: Prelude Op. 28, No. 20 in C minor",
    "performer": "any",
    "notice": "Listen for at least three clearly different loudness levels in under two minutes, and how the soft chords still sound full.",
    "search": "https://www.youtube.com/results?search_query=Chopin+Prelude+Op+28+No+20"
   }
  },
  "Slow Pieces Sounding Repetitive": {
   "tip": "Repetition in slow music is an invitation for variation. Each return of a theme can have slightly different color, pedaling, or breath. Silence and stillness are not empty — they are musical events with weight.",
   "exercise": "If a section repeats, mark it 'A1' and 'A2' in your score. Write one adjective for each (e.g., 'questioning' vs. 'resigned'). Play toward that difference consciously — every repetition should be a decision.",
   "tempo": null,
   "study": {
    "work": "Satie: Gymnopédie No. 1",
    "level": "early-intermediate",
    "why": "The same calm left-hand pattern repeats from start to finish, so variety must come from your touch, color and timing.",
    "imslp": "https://imslp.org/wiki/3_Gymnop%C3%A9dies_(Satie,_Erik)"
   },
   "listen": {
    "piece": "Satie: Gymnopédie No. 1",
    "performer": "compare two pianists",
    "notice": "Listen to how two pianists handle the return of the opening melody. Does it sound the same, or does something shift in color or pace?",
    "search": "https://www.youtube.com/results?search_query=Satie+Gymnopedie+No+1+piano"
   }
  },
  "Memorization": {
   "tip": "Memorize in tiny chunks of 2–4 bars. True memorization means you can start from any point in the piece — not just the beginning. Test yourself by beginning from random spots, especially after a break.",
   "exercise": "Identify three 'danger zones' where you might blank in performance. Drill each one 10 times in isolation, starting from the bar before the danger spot to build a running start into it.",
   "tempo": null,
   "study": {
    "work": "Bach: Little Prelude in C major, BWV 939",
    "level": "early-intermediate",
    "why": "Very short and built on a clear chord pattern, so you can memorize it by understanding the harmony, not just by finger habit.",
    "imslp": "https://imslp.org/wiki/5_Kleine_Pr%C3%A4ludien,_BWV_939-943_(Bach,_Johann_Sebastian)"
   },
   "listen": {
    "piece": "Bach: Prelude in C major, BWV 846 (Well-Tempered Clavier, Book 1)",
    "performer": "any",
    "notice": "Every bar is one broken chord. While listening, try to hear or name when the harmony changes. That is memorizing by ear and structure.",
    "search": "https://www.youtube.com/results?search_query=Bach+Prelude+in+C+major+BWV+846+piano"
   }
  },
  "Accuracy": {
   "tip": "When fixing a passage, stop at every error instead of playing through it, because repeated mistakes get learned. Slow down to the tempo where you play it correctly every single time, then build from there. Closer to a performance, also do some run-throughs without stopping.",
   "exercise": "Practice any error spot in overlapping groups of 3 notes: notes 3–4–5, then 4–5–6, then 5–6–7. This re-contextualizes the mistake and breaks the habit pattern that caused it.",
   "tempo": {
    "start": 50,
    "step": 3,
    "note": "Find the fastest tempo where you get three correct in a row. Start there and go up one step after each set of three correct repetitions. One mistake means going back one step."
   },
   "study": {
    "work": "Czerny: 160 Eight-Measure Exercises, Op. 821 (any early number)",
    "level": "intermediate",
    "why": "Each exercise is only eight bars, so you can aim for perfect accuracy on a complete unit in a few minutes.",
    "imslp": "https://imslp.org/wiki/160_Kurze_%C3%9Cbungen,_Op.821_(Czerny,_Carl)"
   },
   "listen": {
    "piece": "Scarlatti: Keyboard Sonata in D minor, K. 9",
    "performer": "any",
    "notice": "Listen for crisp, clean ornaments and repeated notes. Precision is part of the style.",
    "search": "https://www.youtube.com/results?search_query=Scarlatti+Sonata+K+9+D+minor+piano"
   }
  },
  "Stamina": {
   "tip": "Stamina is built by efficiency, not endurance. Tension wastes enormous energy — a relaxed, well-aligned technique can sustain long practice sessions. Focused 30-minute blocks with rest outperform marathon sessions.",
   "exercise": "Play your most demanding passage continuously for 2 minutes at a comfortable tempo. Stop and note where fatigue appeared first. Address that spot's technique before building duration.",
   "tempo": {
    "start": 80,
    "step": 4,
    "note": "Endurance ladder: keep a moderate tempo and add 30 seconds of playing time per session instead of speed. Raise the tempo one step only after the full duration feels relaxed."
   },
   "study": {
    "work": "Czerny: School of Velocity, Op. 299, No. 1",
    "level": "intermediate",
    "why": "One continuous pattern of right-hand figuration that you can loop to build relaxed endurance.",
    "imslp": "https://imslp.org/wiki/Die_Schule_der_Gel%C3%A4ufigkeit,_Op.299_(Czerny,_Carl)"
   },
   "listen": {
    "piece": "Beethoven: Piano Sonata No. 21 'Waldstein', Op. 53, 1st movement",
    "performer": "any",
    "notice": "Fast repeated chords keep going for minutes. Notice how the energy stays high without the sound turning hard.",
    "search": "https://www.youtube.com/results?search_query=Beethoven+Waldstein+sonata+first+movement"
   }
  },
  "Performance Nerves": {
   "tip": "Performance anxiety is a physical response to perceived threat. The antidote is familiarity — perform as often as possible in low-stakes settings. Playing for one person, then two, then more gradually de-threatens the experience.",
   "exercise": "Before each practice session, sit at the bench and take 10 slow, deep breaths. Then play your opening bars as if you are on stage — full attention, no stopping. Build a consistent pre-practice ritual that will transfer to performance.",
   "tempo": null,
   "study": {
    "work": "Burgmüller Op. 100, No. 1 (La candeur)",
    "level": "early-intermediate",
    "why": "A short, complete piece you can learn securely and 'perform' for family or friends again and again.",
    "imslp": "https://imslp.org/wiki/25_%C3%89tudes_faciles_et_progressives,_Op.100_(Burgm%C3%BCller,_Friedrich)"
   },
   "listen": {
    "piece": "Schumann: Träumerei, Vladimir Horowitz, live in Moscow (1986)",
    "performer": "Vladimir Horowitz",
    "notice": "This is a famous live concert performance. Notice that live playing is about communicating, not perfection, and that the audience is with the performer.",
    "search": "https://www.youtube.com/results?search_query=Horowitz+Moscow+1986+Traumerei"
   }
  }
 },
 "genreOrder": [
  "Baroque",
  "Classical",
  "Romantic",
  "Impressionist",
  "Jazz",
  "Film / Soundtrack",
  "Pop",
  "Minimalism",
  "Contemporary"
 ],
 "genres": {
  "Baroque": {
   "fact": "Bach gave The Well-Tempered Clavier (Book 1, 1722) a title page saying it was written for young musicians eager to learn. It has a prelude and fugue in every one of the 24 major and minor keys. As a 20-year-old in 1705, he walked more than 400 km (about 250 miles) to Lübeck to hear the organist Dieterich Buxtehude and stayed for almost three months.",
   "source_line": "— Johann Sebastian Bach (1685–1750)",
   "listen": [
    {
     "piece": "Bach: Prelude in C major, BWV 846",
     "notice": "One broken chord per bar. Hum the bass note of each bar to hear the harmony move.",
     "search": "https://www.youtube.com/results?search_query=Bach+Prelude+C+major+BWV+846+piano"
    },
    {
     "piece": "Handel: Suite in E major, HWV 430 — 'The Harmonious Blacksmith' variations",
     "notice": "One simple tune comes back with faster and faster decoration in each variation.",
     "search": "https://www.youtube.com/results?search_query=Handel+Harmonious+Blacksmith+piano"
    }
   ],
   "theory": {
    "title": "Find the sequence and the cadence",
    "how": "In your Baroque piece, look for a short pattern that repeats one step higher or lower (a sequence), then find where the music comes to rest (a cadence, usually V–I). Circle both in pencil."
   }
  },
  "Classical": {
   "fact": "Mozart wrote his first symphony (K. 16) in London in 1764, at age eight. At 14, in 1770, he passed the admission test of the Accademia Filarmonica in Bologna, a respected academy of musicians.",
   "source_line": "— Wolfgang Amadeus Mozart (1756–1791)",
   "listen": [
    {
     "piece": "Mozart: Piano Sonata in C major, K. 545, 1st movement",
     "notice": "Hear the left-hand Alberti bass (broken chords) under a clear, singing tune.",
     "search": "https://www.youtube.com/results?search_query=Mozart+Sonata+K+545+first+movement+piano"
    },
    {
     "piece": "Beethoven: 'Pathétique' Sonata, Op. 13, 2nd movement",
     "notice": "A calm melody returns several times; listen for how the accompaniment changes around it.",
     "search": "https://www.youtube.com/results?search_query=Beethoven+Pathetique+2nd+movement+piano"
    }
   ],
   "theory": {
    "title": "Spot the Alberti bass and the I–IV–V–I",
    "how": "Find a left-hand broken-chord pattern (low–high–middle–high). Name the chord in each bar as I, IV or V, and check whether the phrase ends on V (half cadence) or I (full cadence)."
   }
  },
  "Romantic": {
   "fact": "Chopin gave only about 30 public concerts in his career. After moving to Paris he preferred playing in private salons for small audiences, and he reportedly found large concert crowds unnerving.",
   "source_line": "— Frédéric Chopin (1810–1849)",
   "listen": [
    {
     "piece": "Chopin: Nocturne in E-flat major, Op. 9, No. 2",
     "notice": "A singing, ornamented melody over a steady waltz-like left hand. Notice the gentle push and pull of time.",
     "search": "https://www.youtube.com/results?search_query=Chopin+Nocturne+Op+9+No+2"
    },
    {
     "piece": "Schumann: Träumerei (Kinderszenen, Op. 15, No. 7)",
     "notice": "The same short phrase climbs again and again; each time the harmony underneath shifts.",
     "search": "https://www.youtube.com/results?search_query=Schumann+Traumerei+piano"
    }
   ],
   "theory": {
    "title": "Hunt for a chromatic chord",
    "how": "Find a chord with an accidental that isn't in the key. Often it's a secondary dominant (V of V) leading strongly to the next chord. Play the passage with and without it to hear the color it adds."
   }
  },
  "Impressionist": {
   "fact": "Debussy disliked being called an 'Impressionist'. The term came from painting and was first attached to his music in 1887 by the Paris Académie des Beaux-Arts as a criticism. In a 1908 letter to his publisher, Jacques Durand, he complained that the word was being used very inaccurately, especially by art critics.",
   "source_line": "— Claude Debussy (1862–1918)",
   "listen": [
    {
     "piece": "Debussy: Clair de lune",
     "notice": "Listen for chords that drift without a strong pull home, and how the pedal blends them.",
     "search": "https://www.youtube.com/results?search_query=Debussy+Clair+de+lune+piano"
    },
    {
     "piece": "Debussy: Voiles (Préludes, Book 1)",
     "notice": "Built almost entirely on the whole-tone scale; notice the floating, directionless feeling.",
     "search": "https://www.youtube.com/results?search_query=Debussy+Voiles+prelude+piano"
    }
   ],
   "theory": {
    "title": "Play a whole-tone scale and parallel chords",
    "how": "Play C–D–E–F#–G#–A#–C: all whole steps, with no 'home' note. Then slide one chord shape up and down the keys without changing it (planing), as Debussy often does."
   }
  },
  "Jazz": {
   "fact": "Bill Evans was the pianist on Miles Davis's 1959 album Kind of Blue, one of the best-selling jazz albums ever. He also wrote its liner notes, which compare jazz improvisation to a Japanese style of painting where every brushstroke is final and can't be erased.",
   "source_line": "— Bill Evans (1929–1980)",
   "listen": [
    {
     "piece": "Bill Evans Trio: 'Waltz for Debby' (Live at the Village Vanguard, 1961)",
     "notice": "Piano, bass and drums answer each other like a conversation. Notice the soft, close-packed chords.",
     "search": "https://www.youtube.com/results?search_query=Bill+Evans+Waltz+for+Debby+Village+Vanguard+1961"
    },
    {
     "piece": "Miles Davis: 'So What' (Kind of Blue)",
     "notice": "The tune sits on just two scales (modes) for long stretches; listen to Evans's 'answer' chords.",
     "search": "https://www.youtube.com/results?search_query=Miles+Davis+So+What+Kind+of+Blue"
    }
   ],
   "theory": {
    "title": "ii–V–I with shell voicings",
    "how": "In C: Dm7 – G7 – Cmaj7. Left hand plays only the root and 7th (D–C, G–F, C–B). Right hand adds the 3rd on top. Then try it in F and B-flat."
   }
  },
  "Film / Soundtrack": {
   "fact": "John Williams studied piano at Juilliard and worked as a jazz and studio pianist in New York and Los Angeles before becoming a film composer. With 54 Academy Award nominations, he is the most-nominated living person and the only person nominated in seven different decades (1960s–2020s).",
   "source_line": "— John Williams (b. 1932)",
   "listen": [
    {
     "piece": "John Williams: 'Hedwig's Theme' (Harry Potter), piano arrangement",
     "notice": "Listen for the opening motif and how it returns each time a little altered.",
     "search": "https://www.youtube.com/results?search_query=Hedwig%27s+Theme+piano"
    },
    {
     "piece": "Joe Hisaishi: 'One Summer's Day' (Spirited Away), piano",
     "notice": "A simple melody over flowing chords. Notice how the harmony carries the emotion more than the tune does.",
     "search": "https://www.youtube.com/results?search_query=Joe+Hisaishi+One+Summer%27s+Day+piano"
    }
   ],
   "theory": {
    "title": "Track a leitmotif",
    "how": "Pick a short theme (3–6 notes). Play it in major, then minor, then slower and lower. That's how film composers make one idea fit different scenes."
   }
  },
  "Pop": {
   "fact": "Elton John (born Reginald Dwight) is said to have picked out tunes by ear on the family piano at about age three. At 11 he won a junior scholarship to London's Royal Academy of Music and studied there on Saturday mornings for several years.",
   "source_line": "— Elton John (b. 1947)",
   "listen": [
    {
     "piece": "Elton John: 'Your Song'",
     "notice": "The piano accompaniment carries the whole song. Listen for the bass line moving step by step under the chords.",
     "search": "https://www.youtube.com/results?search_query=Elton+John+Your+Song"
    },
    {
     "piece": "Billy Joel: 'Piano Man'",
     "notice": "A waltz feel (3 beats) with a walking bass line. Count along: 1-2-3.",
     "search": "https://www.youtube.com/results?search_query=Billy+Joel+Piano+Man"
    }
   ],
   "theory": {
    "title": "The I–V–vi–IV loop",
    "how": "In C: C – G – Am – F. Loop it with root-position chords, then use inversions so your hand barely moves (C – G/B – Am – F/A). Hum a tune over it; countless pop songs use it."
   }
  },
  "Minimalism": {
   "fact": "Into his early 40s, Philip Glass supported himself as a New York plumber and taxi driver. Time magazine reported that he was still driving a cab on his 41st birthday, even after his opera Einstein on the Beach had played the Metropolitan Opera in 1976. By his own account, Time's art critic Robert Hughes once walked in and found him installing a dishwasher.",
   "source_line": "— Philip Glass (b. 1937)",
   "listen": [
    {
     "piece": "Philip Glass: 'Opening' (Glassworks)",
     "notice": "Steady broken chords against a different-speed pattern in the other hand. Notice the 3-against-2 feeling.",
     "search": "https://www.youtube.com/results?search_query=Philip+Glass+Opening+Glassworks+piano"
    },
    {
     "piece": "Philip Glass: Metamorphosis One",
     "notice": "A short pattern repeats with tiny changes; listen for the exact moment something shifts.",
     "search": "https://www.youtube.com/results?search_query=Philip+Glass+Metamorphosis+One+piano"
    }
   ],
   "theory": {
    "title": "Additive process and 3-against-2",
    "how": "Pick a 4-note pattern. Play it, then add one note, then another (1-2-3-4, 1-2-3-4-5…). Then tap 3 even beats in the right hand against 2 in the left until it feels smooth."
   }
  },
  "Contemporary": {
   "fact": "Yuja Wang trained at the Curtis Institute of Music with Gary Graffman. Her international break came in March 2007, when she replaced Martha Argerich at short notice in Tchaikovsky's First Piano Concerto with the Boston Symphony Orchestra. In 2019 she premiered John Adams's piano concerto 'Must the Devil Have All the Good Tunes?', which he wrote for her.",
   "source_line": "— Yuja Wang (b. 1987)",
   "listen": [
    {
     "piece": "John Adams: Must the Devil Have All the Good Tunes? (Yuja Wang)",
     "notice": "Listen for the funky, driving bass line and how the piano works like a rhythm-section instrument.",
     "search": "https://www.youtube.com/results?search_query=Yuja+Wang+John+Adams+Must+the+Devil+Have+All+the+Good+Tunes"
    },
    {
     "piece": "Ligeti: Étude No. 1 'Désordre'",
     "notice": "The right hand plays only white keys and the left only black keys, drifting out of sync. Notice the controlled chaos.",
     "search": "https://www.youtube.com/results?search_query=Ligeti+Etude+Desordre+piano"
    }
   ],
   "theory": {
    "title": "Black keys vs. white keys",
    "how": "Left hand: play a pattern on the black keys only (a pentatonic scale). Right hand: play on the white keys only. Play them together and listen to the clash. This is the idea behind Ligeti's 'Désordre'."
   }
  }
 },
 "warmups": [
  {
   "name": "Shake-out and wrist circles",
   "minutes": 2,
   "how": "Away from the piano, let your arms hang and shake them loosely, then make slow, small wrist circles in both directions. Gently open and close your hands. Nothing should pull or hurt — this is waking up, not stretching hard.",
   "based_on": "standard practice (performing-arts health guidance: gentle warm-up, no forced stretching)"
  },
  {
   "name": "Five-finger patterns",
   "minutes": 3,
   "how": "Place your hand on C–D–E–F–G. Play up and down legato, then staccato, then hands together, slowly. Repeat on G and D. Listen for every note being the same volume.",
   "based_on": "Czerny, The Five Fingers, Op. 777"
  },
  {
   "name": "Hanon No. 1, slowly",
   "minutes": 3,
   "how": "Play Hanon's first exercise at a slow, comfortable tempo, hands together, lifting each finger just a little. Stop if your forearm tightens.",
   "based_on": "Hanon, The Virtuoso Pianist, No. 1"
  },
  {
   "name": "Contrary-motion scales",
   "minutes": 3,
   "how": "Start both thumbs on middle C and play the C major scale outward in opposite directions, two octaves. The fingering mirrors in both hands, so it's easier than parallel scales. Then try G major.",
   "based_on": "standard practice"
  },
  {
   "name": "Slow arpeggios with arm travel",
   "minutes": 3,
   "how": "C major arpeggio, two octaves, hands separately, very slowly. Let the elbow and arm glide sideways so the thumb passes under without twisting the wrist.",
   "based_on": "standard practice"
  },
  {
   "name": "Triad inversions walk",
   "minutes": 3,
   "how": "Play C major in root position, then first inversion, then second, moving up the keyboard and back. Do it as blocked chords, then broken. Then try G and F major.",
   "based_on": "standard practice"
  },
  {
   "name": "Arm-weight drops",
   "minutes": 2,
   "how": "On one finger at a time (start with 3), let your relaxed arm drop into a key from a few inches up, then lift off. Aim for a full, round tone with no hitting. Try soft and loud drops.",
   "based_on": "standard practice (arm-weight technique)"
  },
  {
   "name": "Chromatic scale, hands together",
   "minutes": 2,
   "how": "Starting on C, play the chromatic scale one octave using 1 on white keys and 3 on black keys (2 on the E–F and B–C pairs where needed). Go slowly and evenly, then reverse.",
   "based_on": "standard practice"
  }
 ],
 "quick": {
  "play": [
   {
    "title": "Minuet in G, first 8 bars",
    "minutes": 8,
    "how": "Play the first phrase hands separately, then together. Aim for a clear question-and-answer shape between bars 1–4 and 5–8.",
    "source": "Bach (attrib. Petzold), Minuet in G major, BWV Anh. 114",
    "imslp": "https://imslp.org/wiki/Minuet_in_G_major,_BWV_Anh.114_(Bach,_Johann_Sebastian)"
   },
   {
    "title": "La candeur — the first line",
    "minutes": 6,
    "how": "Learn only the first line. Keep the right hand singing and the left-hand chords soft.",
    "source": "Burgmüller Op. 100, No. 1",
    "imslp": "https://imslp.org/wiki/25_%C3%89tudes_faciles_et_progressives,_Op.100_(Burgm%C3%BCller,_Friedrich)"
   },
   {
    "title": "Arabesque speed check",
    "minutes": 7,
    "how": "Take the opening bars and play them at a slow tempo, then three notches faster on the metronome, staying even.",
    "source": "Burgmüller Op. 100, No. 2",
    "imslp": "https://imslp.org/wiki/25_%C3%89tudes_faciles_et_progressives,_Op.100_(Burgm%C3%BCller,_Friedrich)"
   },
   {
    "title": "One eight-bar Czerny",
    "minutes": 8,
    "how": "Pick any early number from Op. 821 and play it perfectly three times in a row at any tempo.",
    "source": "Czerny, 160 Eight-Measure Exercises, Op. 821",
    "imslp": "https://imslp.org/wiki/160_Kurze_%C3%9Cbungen,_Op.821_(Czerny,_Carl)"
   },
   {
    "title": "Hanon in a new key",
    "minutes": 5,
    "how": "Play Hanon No. 1 starting on G instead of C, using the same fingering pattern. Watch for the F-sharp.",
    "source": "Hanon, The Virtuoso Pianist, No. 1",
    "imslp": "https://imslp.org/wiki/The_Virtuoso_Pianist_(Hanon,_Charles-Louis)"
   },
   {
    "title": "Little Prelude in C — harmony walk",
    "minutes": 8,
    "how": "Play only the first chord of each bar as a block chord. Then play the written version and listen for those chords inside it.",
    "source": "Bach, Little Prelude in C major, BWV 939",
    "imslp": "https://imslp.org/wiki/5_Kleine_Pr%C3%A4ludien,_BWV_939-943_(Bach,_Johann_Sebastian)"
   },
   {
    "title": "Sonatina scale runs",
    "minutes": 8,
    "how": "Find the scale runs in the first movement of Clementi Op. 36 No. 1 and practice just those, in groups of four.",
    "source": "Clementi, Sonatina Op. 36, No. 1",
    "imslp": "https://imslp.org/wiki/6_Sonatinas,_Op.36_(Clementi,_Muzio)"
   },
   {
    "title": "Ragtime left hand",
    "minutes": 6,
    "how": "Play only the left hand of the first section of The Entertainer: bass note, chord, bass note, chord. Look ahead before each jump.",
    "source": "Joplin, The Entertainer",
    "imslp": "https://imslp.org/wiki/The_Entertainer_(Joplin,_Scott)"
   },
   {
    "title": "Gymnopédie: two colors",
    "minutes": 6,
    "how": "Play the first 8 bars twice: once very soft and still, once a little warmer and more moving. Decide which you like.",
    "source": "Satie, Gymnopédie No. 1",
    "imslp": "https://imslp.org/wiki/3_Gymnop%C3%A9dies_(Satie,_Erik)"
   },
   {
    "title": "Chopin's E-minor chords, left hand only",
    "minutes": 7,
    "how": "Play the left-hand chords of the first line with legato pedaling, changing the pedal right after each new chord.",
    "source": "Chopin, Prelude Op. 28, No. 4",
    "imslp": "https://imslp.org/wiki/Preludes,_Op.28_(Chopin,_Fr%C3%A9d%C3%A9ric)"
   },
   {
    "title": "Melodie balance test",
    "minutes": 6,
    "how": "Play the right-hand tune forte and the left hand as quietly as possible. Then even out the balance until it sounds natural.",
    "source": "Schumann, Album for the Young, Op. 68, No. 1",
    "imslp": "https://imslp.org/wiki/Album_f%C3%BCr_die_Jugend,_Op.68_(Schumann,_Robert)"
   },
   {
    "title": "Soldiers' march articulation",
    "minutes": 5,
    "how": "Play the opening with exaggerated staccatos and accents, then as marked.",
    "source": "Schumann, Album for the Young, Op. 68, No. 2",
    "imslp": "https://imslp.org/wiki/Album_f%C3%BCr_die_Jugend,_Op.68_(Schumann,_Robert)"
   },
   {
    "title": "Five-finger study",
    "minutes": 4,
    "how": "Play one exercise from Czerny's Five Fingers, Op. 777, keeping the hand in one position and fully relaxed.",
    "source": "Czerny, The Five Fingers, Op. 777",
    "imslp": "https://imslp.org/wiki/Les_cinq_doigts,_Op.777_(Czerny,_Carl)"
   },
   {
    "title": "A children's piece by Tchaikovsky",
    "minutes": 10,
    "how": "Sight-read the first page of 'Morning Prayer' (No. 1), a slow chorale. Keep going without stopping.",
    "source": "Tchaikovsky, Album for the Young, Op. 39, No. 1",
    "imslp": "https://imslp.org/wiki/Children's_Album,_Op.39_(Tchaikovsky,_Pyotr)"
   },
   {
    "title": "Improvise on four chords",
    "minutes": 5,
    "how": "Left hand loops C – G – Am – F. Right hand improvises using only the notes C, D, E, G and A. No wrong notes possible.",
    "source": "",
    "imslp": ""
   }
  ],
  "listen": [
   {
    "title": "Count the voices",
    "minutes": 3,
    "piece": "Bach: Invention No. 1 in C major",
    "notice": "How many separate lines are playing? Follow the opening motif as it passes between hands.",
    "search": "https://www.youtube.com/results?search_query=Bach+Invention+No+1+C+major+piano"
   },
   {
    "title": "Spot the variation",
    "minutes": 5,
    "piece": "Handel: 'The Harmonious Blacksmith'",
    "notice": "Raise a finger each time a new variation starts.",
    "search": "https://www.youtube.com/results?search_query=Handel+Harmonious+Blacksmith+piano"
   },
   {
    "title": "Major or minor?",
    "minutes": 4,
    "piece": "Schumann: Album for the Young, 'Melodie' and 'Armes Waisenkind' (No. 6)",
    "notice": "One is major, one is minor. Which is which, and what mood does each create?",
    "search": "https://www.youtube.com/results?search_query=Schumann+Album+for+the+Young+No+6+Armes+Waisenkind"
   },
   {
    "title": "Two pianists, one nocturne",
    "minutes": 8,
    "piece": "Chopin: Nocturne Op. 9, No. 2",
    "notice": "Compare two recordings. Who takes more time at the high points?",
    "search": "https://www.youtube.com/results?search_query=Chopin+Nocturne+Op+9+No+2"
   },
   {
    "title": "Find the cadence",
    "minutes": 3,
    "piece": "Mozart: Sonata K. 545, 1st movement (opening)",
    "notice": "Clap when you hear a phrase come to rest.",
    "search": "https://www.youtube.com/results?search_query=Mozart+Sonata+K+545+first+movement"
   },
   {
    "title": "Pedal haze",
    "minutes": 5,
    "piece": "Debussy: Clair de lune",
    "notice": "Listen for moments when the sound is blended and moments when it's suddenly cleared.",
    "search": "https://www.youtube.com/results?search_query=Debussy+Clair+de+lune+piano"
   },
   {
    "title": "Whole-tone hunt",
    "minutes": 4,
    "piece": "Debussy: Voiles",
    "notice": "Does the music ever feel like it has arrived home? Why not?",
    "search": "https://www.youtube.com/results?search_query=Debussy+Voiles+piano"
   },
   {
    "title": "Rag rhythm",
    "minutes": 4,
    "piece": "Joplin: Maple Leaf Rag",
    "notice": "Tap the steady left-hand beat and feel the right hand 'pull' against it.",
    "search": "https://www.youtube.com/results?search_query=Scott+Joplin+Maple+Leaf+Rag+piano"
   },
   {
    "title": "Conversation in a trio",
    "minutes": 7,
    "piece": "Bill Evans Trio: 'Waltz for Debby' (1961)",
    "notice": "When does the bass take the lead? When does the piano step back?",
    "search": "https://www.youtube.com/results?search_query=Bill+Evans+Waltz+for+Debby+1961"
   },
   {
    "title": "Count the dynamic levels",
    "minutes": 2,
    "piece": "Chopin: Prelude Op. 28, No. 20",
    "notice": "How many different loudness levels do you hear in under two minutes?",
    "search": "https://www.youtube.com/results?search_query=Chopin+Prelude+Op+28+No+20"
   },
   {
    "title": "Motif tracker",
    "minutes": 4,
    "piece": "John Williams: 'Hedwig's Theme'",
    "notice": "Hum the opening motif. How many times does it return?",
    "search": "https://www.youtube.com/results?search_query=Hedwig%27s+Theme+John+Williams"
   },
   {
    "title": "When does it change?",
    "minutes": 5,
    "piece": "Philip Glass: Metamorphosis One",
    "notice": "Raise a hand at each moment the repeating pattern shifts.",
    "search": "https://www.youtube.com/results?search_query=Philip+Glass+Metamorphosis+One"
   },
   {
    "title": "Pop bass line",
    "minutes": 4,
    "piece": "Elton John: 'Your Song'",
    "notice": "Follow only the lowest piano notes. Do they step or leap?",
    "search": "https://www.youtube.com/results?search_query=Elton+John+Your+Song"
   },
   {
    "title": "Hands on different colors",
    "minutes": 3,
    "piece": "Ligeti: Étude 'Désordre'",
    "notice": "Listen for two layers drifting apart rhythmically.",
    "search": "https://www.youtube.com/results?search_query=Ligeti+Desordre"
   },
   {
    "title": "Live vs. studio",
    "minutes": 6,
    "piece": "Schumann: Träumerei — Horowitz live in Moscow (1986)",
    "notice": "What does a live performance have that a perfect studio recording might not?",
    "search": "https://www.youtube.com/results?search_query=Horowitz+Traumerei+Moscow+1986"
   }
  ],
  "theory": [
   {
    "title": "Circle of fifths walk",
    "minutes": 5,
    "how": "Starting on C, play the root of each key going up by fifths (C–G–D–A–E–B…) and say how many sharps each key has."
   },
   {
    "title": "Interval ear test",
    "minutes": 4,
    "how": "Play two notes without looking at which (or have someone else play them). Sing them back, then guess the interval: 2nd, 3rd, 5th or octave. Check on the keys."
   },
   {
    "title": "Triads in every inversion",
    "minutes": 5,
    "how": "Play C, F and G major triads in root position, then first and second inversion. Say the name of each inversion as you play it."
   },
   {
    "title": "Cadence trio",
    "minutes": 4,
    "how": "In C, play a perfect cadence (G–C), a plagal cadence (F–C) and a half cadence (C–G). Describe how each one feels: finished, 'amen', or unfinished."
   },
   {
    "title": "Roman numerals in your own piece",
    "minutes": 8,
    "how": "Take the first 8 bars of a piece you're learning. Write the Roman numeral of the main chord in each bar."
   },
   {
    "title": "One-minute sight-read",
    "minutes": 3,
    "how": "Open any easy piece you've never played. Look for 30 seconds (key, time signature, patterns), then play 4 bars without stopping."
   },
   {
    "title": "Natural vs. harmonic minor",
    "minutes": 4,
    "how": "Play A natural minor, then A harmonic minor (raise G to G-sharp). Listen for the 'exotic' step between F and G-sharp."
   },
   {
    "title": "Build a dominant seventh",
    "minutes": 4,
    "how": "Play G–B–D–F and resolve it to C–E–G (or C–C–E). Then do the same in F major (C7 → F) and D major (A7 → D)."
   },
   {
    "title": "Melody by ear",
    "minutes": 6,
    "how": "Pick out a tune you know (a birthday song, a TV theme) starting on C. Then try starting it on G."
   },
   {
    "title": "Key signature flash",
    "minutes": 3,
    "how": "Name the major key for 1, 2, 3 and 4 sharps, then 1, 2, 3 and 4 flats. Play each scale's first five notes to check."
   },
   {
    "title": "Relative minor finder",
    "minutes": 3,
    "how": "For C, G, F and D major, count down three half steps to find the relative minor. Play both scales and compare."
   },
   {
    "title": "Rhythm dictation",
    "minutes": 4,
    "how": "Tap a 2-bar rhythm from your piece. Write it on paper without looking at the score, then check."
   },
   {
    "title": "Pentatonic improv",
    "minutes": 4,
    "how": "Improvise using only the black keys for one minute. That's a pentatonic scale, used in folk, pop and Debussy."
   },
   {
    "title": "Modes on white keys",
    "minutes": 5,
    "how": "Play white-key scales from D to D (Dorian) and from G to G (Mixolydian). Compare their moods with C to C (major)."
   },
   {
    "title": "Spot the sequence",
    "minutes": 5,
    "how": "Find a pattern in your current piece that repeats higher or lower. Play just the pattern, then the sequence."
   }
  ]
 },
 "motivations": [
  "Every pianist you admire was once stuck on exactly this kind of problem. Being able to name what's hard means you're already thinking like a serious musician.",
  "Progress at the piano is rarely a straight line. Some days a passage clicks; some days it refuses. Both kinds of days are part of the same work. Show up tomorrow.",
  "The practice room is the one place you're allowed to be imperfect. Play it slowly. Play it wrong. Fix it. That isn't failure. That's practicing.",
  "Most people practice what they're already good at. You chose the hard part. That's the real discipline.",
  "Slow practice isn't the opposite of fast playing. It's how fast playing gets built.",
  "Ten focused minutes beat an hour of running through the piece and hoping. You're doing the focused kind.",
  "A passage that feels impossible today is usually just one you haven't slowed down enough yet.",
  "Your hands are learning even after you stop. That's one reason a short break, or a night's sleep, often makes tomorrow's playing better.",
  "Listening is practice too. The clearer the sound in your head, the clearer the sound under your fingers.",
  "Mistakes are information, not verdicts. Each one tells you exactly where to look next.",
  "Nobody hears your practice except you. So make it honest, make it slow, and make it yours.",
  "The goal isn't to play it perfectly once. It's to play it well so many times that well becomes normal.",
  "Some of the best practice sessions don't feel good while they're happening. Trust the work.",
  "Pick one bar. Make it beautiful. Then pick the next one. That's how whole pieces get learned.",
  "You don't have to love every minute of practice. You just have to come back to it."
 ]
};

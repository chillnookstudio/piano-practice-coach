// ============================================
// mood-kpop-mix.js
// This file is the BRAIN of the app.
// It holds all the data and all the logic.
// ============================================


// ══════════════════════════════════════════════════════
//  YOUR SONG LIST  ← this is where you add/edit songs!
// ══════════════════════════════════════════════════════
//
// Each song has three parts:
//   title  → the song name (in quotes)
//   artist → who performs it (in quotes)
//   tags   → a list of mood words that describe it
//
// ── HOW TO ADD A SONG ─────────────────────────────────
//   1. Find the right artist section below (or the "OTHERS" section)
//   2. Copy any existing line
//   3. Paste it at the end of that section (before the blank line)
//   4. Change the title, artist, and tags
//
//   Example new line:
//   { title: "My Song", artist: "My Artist", tags: ["happy", "chill"] },
//
// ── HOW TO REMOVE A SONG ──────────────────────────────
//   Delete the whole line for that song. (Don't forget the comma at the end!)
//
// ── HOW TO EDIT TAGS ──────────────────────────────────
//   Add or remove words from the tags list.
//   Each tag must be in quotes and separated by commas.
//
//   Available mood words to use as tags:
//   happy, sad, chill, hype, romantic, cool, fierce, dark, cute, dreamy,
//   soft, emotional, nostalgic, powerful, intense, fun, warm, smooth,
//   energetic, beautiful, artistic, confident, upbeat, mystical, futuristic
// ══════════════════════════════════════════════════════

const songs = [

  // ── BTS ───────────────────────────────────────────
  { title: "Dynamite",           artist: "BTS",               tags: ["happy", "fun", "hype", "upbeat"] },
  { title: "Spring Day",         artist: "BTS",               tags: ["sad", "emotional", "nostalgic", "beautiful"] },
  { title: "Fire",               artist: "BTS",               tags: ["hype", "energetic", "fun", "powerful"] },
  { title: "Black Swan",         artist: "BTS",               tags: ["dark", "emotional", "intense", "artistic"] },
  { title: "Still With You",     artist: "Jungkook",          tags: ["chill", "romantic", "soft", "dreamy"] },

  // ── BLACKPINK ─────────────────────────────────────
  { title: "Ddu-Du Ddu-Du",      artist: "BLACKPINK",         tags: ["cool", "fierce", "hype", "powerful"] },
  { title: "How You Like That",  artist: "BLACKPINK",         tags: ["fierce", "hype", "cool", "powerful"] },
  { title: "Stay",               artist: "BLACKPINK",         tags: ["sad", "emotional", "soft"] },
  { title: "Lovesick Girls",     artist: "BLACKPINK",         tags: ["sad", "romantic", "emotional"] },

  // ── TWICE ─────────────────────────────────────────
  { title: "TT",                 artist: "TWICE",             tags: ["cute", "fun", "happy"] },
  { title: "Fancy",              artist: "TWICE",             tags: ["cool", "fun", "upbeat", "happy"] },
  { title: "Cheer Up",           artist: "TWICE",             tags: ["cute", "happy", "fun"] },
  { title: "Feel Special",       artist: "TWICE",             tags: ["emotional", "romantic", "soft", "beautiful"] },

  // ── IU ────────────────────────────────────────────
  { title: "Eight",              artist: "IU ft. Suga",       tags: ["chill", "nostalgic", "dreamy", "soft"] },
  { title: "Palette",            artist: "IU",                tags: ["chill", "happy", "soft", "dreamy"] },
  { title: "Through the Night",  artist: "IU",                tags: ["romantic", "soft", "chill", "nostalgic"] },
  { title: "Celebrity",          artist: "IU",                tags: ["happy", "soft", "romantic", "warm"] },

  // ── RED VELVET ────────────────────────────────────
  { title: "Psycho",             artist: "Red Velvet",        tags: ["cool", "dark", "fierce", "intense"] },
  { title: "Bad Boy",            artist: "Red Velvet",        tags: ["cool", "chill", "dark", "smooth"] },

  // ── EXO ───────────────────────────────────────────
  { title: "Monster",            artist: "EXO",               tags: ["dark", "powerful", "fierce", "hype"] },
  { title: "Growl",              artist: "EXO",               tags: ["cool", "smooth", "romantic"] },
  { title: "Can You Feel It",    artist: "EXO",               tags: ["romantic", "warm", "soft", "happy"] },

  // ── ITZY ──────────────────────────────────────────
  { title: "WANNABE",            artist: "ITZY",              tags: ["hype", "fierce", "fun", "confident"] },
  { title: "Dalla Dalla",        artist: "ITZY",              tags: ["fierce", "hype", "cool", "confident"] },

  // ── STRAY KIDS ────────────────────────────────────
  { title: "Miroh",              artist: "Stray Kids",        tags: ["hype", "powerful", "fierce", "energetic"] },
  { title: "Side Effects",       artist: "Stray Kids",        tags: ["dark", "intense", "hype", "emotional"] },
  { title: "God's Menu",         artist: "Stray Kids",        tags: ["cool", "hype", "fierce"] },

  // ── aespa ─────────────────────────────────────────
  { title: "Next Level",         artist: "aespa",             tags: ["cool", "fierce", "hype", "futuristic"] },
  { title: "Savage",             artist: "aespa",             tags: ["cool", "fierce", "hype"] },
  { title: "Spicy",             artist: "aespa",             tags: ["confident", "fierce", "intense"] },

  // ── ILLIT ─────────────────────────────────────────
  { title: "Magnetic",         artist: "ILLIT",             tags: ["dreamy", "fun", "cute", "soft"] },
  { title: "Cherish",             artist: "ILLIT",             tags: ["romantic", "warm", "cute"] },
  { title: "Tick-Tack",             artist: "ILLIT",             tags: ["fun", "energetic", "hype"] },
  { title: "Billyeon Goyangi",             artist: "ILLIT",             tags: ["dreamy", "dreamy", "romantic"] },

  // ── NJZ ─────────────────────────────────────────
  { title: "How Sweet",         artist: "NJZ",             tags: ["cool", "chill", "hype", "dreamy"] },
  { title: "OMG",             artist: "NJZ",             tags: ["cool", "confident", "hype"] },
  { title: "ATTENTION",             artist: "NJZ",             tags: ["cool", "confident", "energetic", "fierce"] },
  { title: "Bubble Gum",             artist: "NJZ",             tags: ["romantic", "nostalgic", "soft"] },

  // ── OTHERS ────────────────────────────────────────
  { title: "Love Scenario",      artist: "iKON",              tags: ["romantic", "happy", "fun", "nostalgic"] },
  { title: "Rollin'",            artist: "Brave Girls",       tags: ["fun", "happy", "upbeat", "nostalgic"] },
  { title: "Gee",                artist: "Girls' Generation", tags: ["cute", "happy", "fun", "nostalgic"] },
  { title: "On the Ground",      artist: "Rosé",              tags: ["emotional", "intense", "dreamy", "nostalgic"] },

];


// ══════════════════════════════════════════════════════
//  SYNONYM MAP
//  Translates words people might type into tags the songs use.
// ══════════════════════════════════════════════════════
//
// If you type "hopeful", the app also searches for songs tagged
// "emotional", "beautiful", and "warm" — because hopeful maps to those.
//
// To add your own synonym:
//   yourword: ["tag1", "tag2", "tag3"],

const synonyms = {
  hopeful:     ["emotional", "beautiful", "warm"],
  melancholy:  ["sad", "emotional", "nostalgic"],
  bittersweet: ["sad", "nostalgic", "beautiful"],
  mellow:      ["chill", "soft", "dreamy"],
  uplifting:   ["happy", "upbeat", "warm"],
  moody:       ["emotional", "dark", "chill"],
  tender:      ["soft", "romantic", "warm"],
  relaxed:     ["chill", "soft", "smooth"],
  vibrant:     ["hype", "fun", "upbeat"],
  aesthetic:   ["dreamy", "artistic", "beautiful"],
  lonely:      ["sad", "emotional", "soft"],
  mysterious:  ["dark", "dreamy", "mystical"],
  artsy:       ["artistic", "emotional", "dreamy"],
  confident:   ["confident", "fierce", "cool"],
  energetic:   ["hype", "energetic", "powerful"],
  peaceful:    ["chill", "soft", "dreamy"],
  angry:       ["fierce", "dark", "intense"],
  heartbreak:  ["sad", "romantic", "emotional"],
  nostalgic:   ["nostalgic", "emotional", "beautiful"],
  futuristic:  ["futuristic", "cool", "hype"],
};


// ══════════════════════════════════════════════════════
//  MOOD DESCRIPTIONS
//  Short personal messages shown above the playlist.
// ══════════════════════════════════════════════════════
//
// One message per mood word. Add your own by following the pattern:
//   yourword: "Your message here ✨",

const moodDescriptions = {
  happy:     "Bright energy all the way — these songs will lift you right up. ✨",
  sad:       "For when you need music that truly understands. Let it all out. 🌧️",
  chill:     "Soft, easy, no pressure. Just you and a good song. 🌙",
  hype:      "You're ready. These songs will get you all the way there. 🔥",
  romantic:  "Tender and full of feeling — perfect for quiet, close moments. 🌸",
  cool:      "Effortlessly you. These songs have that smooth, unshakeable energy. 🖤",
  fierce:    "Unstoppable. Play these loud and don't look back. 💜",
  dark:      "Deep, intense, and unapologetically complex. 🌑",
  cute:      "Sweet, bubbly, and full of charm. Impossible not to smile. 🍬",
  dreamy:    "Soft focus, pastel skies, and a faraway feeling. 🌫️",
  soft:      "Gentle and close — like something whispered just for you. 🤍",
  emotional: "Big feelings, held gently. These songs know exactly what you mean. 💧",
  nostalgic: "A quiet ache for something you can't quite name. 🎞️",
  fun:       "Just pure joy. No overthinking. Turn it up. 🎉",
  warm:      "Like a hug in song form. Stay here a while. 🧡",
  powerful:  "These songs carry weight. Feel every note. 🎶",
  intense:   "No halfway. These songs go all in. ⚡",
  smooth:    "Effortless flow. Let it take you somewhere easy. 🌊",
};


// ══════════════════════════════════════════════════════
//  COMBINATION DESCRIPTIONS
//  Special messages for specific two-mood pairings.
//  The key is "mood1+mood2" (both directions are listed).
// ══════════════════════════════════════════════════════

const combinedDescriptions = {
  "sad+hopeful":       "For when you're carrying something tender but still looking toward the light. 🌅",
  "hopeful+sad":       "For when you're carrying something tender but still looking toward the light. 🌅",
  "romantic+chill":    "Soft and close — the kind of feeling you want to stay in forever. 🕯️",
  "chill+romantic":    "Soft and close — the kind of feeling you want to stay in forever. 🕯️",
  "sad+beautiful":     "There's something quietly stunning about music that hurts this beautifully. 💐",
  "beautiful+sad":     "There's something quietly stunning about music that hurts this beautifully. 💐",
  "hype+cool":         "Confident energy, no apologies. Turn it all the way up. 🔥",
  "cool+hype":         "Confident energy, no apologies. Turn it all the way up. 🔥",
  "dreamy+sad":        "Floating somewhere between longing and a kind of peace. 🌙",
  "sad+dreamy":        "Floating somewhere between longing and a kind of peace. 🌙",
  "romantic+sad":      "The kind of love that lingers long after it's gone. 🥀",
  "sad+romantic":      "The kind of love that lingers long after it's gone. 🥀",
  "cute+happy":        "Pure sunshine. Genuinely impossible not to smile. ☀️",
  "happy+cute":        "Pure sunshine. Genuinely impossible not to smile. ☀️",
  "fierce+emotional":  "Strong on the outside, soft on the inside. Both are true at once. 💜",
  "emotional+fierce":  "Strong on the outside, soft on the inside. Both are true at once. 💜",
  "dark+dreamy":       "Shadowy and beautiful — like a dream you're not sure you want to wake from. 🖤🌫️",
  "dreamy+dark":       "Shadowy and beautiful — like a dream you're not sure you want to wake from. 🖤🌫️",
  "chill+sad":         "Quiet and blue. Sometimes that's exactly where you need to be. 💙",
  "sad+chill":         "Quiet and blue. Sometimes that's exactly where you need to be. 💙",
  "happy+emotional":   "Joy that has depth behind it — the kind that makes your eyes water a little. 🌈",
  "emotional+happy":   "Joy that has depth behind it — the kind that makes your eyes water a little. 🌈",
};


// ══════════════════════════════════════════════════════
//  CONNECTOR WORDS
//  Words people write to connect moods that aren't moods themselves.
//  We filter these out before searching.
//  Example: "sad but hopeful" → ["sad", "hopeful"]
// ══════════════════════════════════════════════════════

const CONNECTORS = new Set([
  "but", "and", "yet", "with", "or", "so", "very",
  "really", "a", "the", "i", "feel", "feeling", "am",
  "kind", "of", "bit", "little", "pretty", "quite", "so"
]);


// ── EVENT LISTENERS ────────────────────────────────────
// "Listen" for two things:
//   1. The button being clicked → run findMix()
//   2. Enter key pressed in the text box → run findMix()

document.getElementById("find-btn").addEventListener("click", findMix);

document.getElementById("mood-input").addEventListener("keydown", function(e) {
  if (e.key === "Enter") findMix();
});


// ── setMood() ──────────────────────────────────────────
// Called when you click one of the hint tags at the top.
// Fills the text box and automatically searches.

function setMood(word) {
  const input = document.getElementById("mood-input");
  const words = input.value.trim().split(/\s+/).filter(w => w.length > 0);

  // If box has 0 or 1 word, add this word. If already 2+ words, replace.
  if (words.length < 2) {
    input.value = words.concat(word).join(" ");
  } else {
    input.value = word;
  }

  findMix();
}


// ── findMix() ──────────────────────────────────────────
// THE MAIN FUNCTION — runs every time you search.
//
// Steps:
//   1. Read your input, strip connector words (but, and, etc.)
//   2. Expand mood words using the synonyms map
//   3. Score every song (more matching tags = higher score)
//   4. Show a personal mood description
//   5. Display the top 10 results

function findMix() {
  const rawInput = document.getElementById("mood-input").value.toLowerCase().trim();

  // Step 1 — Split into words, remove connectors
  const allWords = rawInput.split(/\s+/).filter(w => w.length > 0);
  const moodWords = allWords.filter(w => !CONNECTORS.has(w));

  const resultsDiv = document.getElementById("results");
  const descDiv    = document.getElementById("mood-description");

  // If nothing meaningful was typed, ask for input
  if (moodWords.length === 0) {
    descDiv.classList.add("hidden");
    resultsDiv.classList.remove("hidden");
    resultsDiv.innerHTML = `<p class="no-results">Please type at least one mood word first.</p>`;
    return;
  }

  // Step 2 — Expand with synonyms
  // If you typed "hopeful", we also search for "emotional", "beautiful", "warm"
  // expandedTags is a Set, which means no duplicates are added automatically
  const expandedTags = new Set(moodWords);
  moodWords.forEach(word => {
    if (synonyms[word]) {
      synonyms[word].forEach(tag => expandedTags.add(tag));
    }
  });

  // Step 3 — Score each song
  // For each tag in expandedTags, check if the song has a matching tag.
  // Score goes up by 1 for each match. Higher score = better match.
  const scored = songs.map(song => {
    let score = 0;
    expandedTags.forEach(tag => {
      if (song.tags.some(songTag => songTag.includes(tag) || tag.includes(songTag))) {
        score++;
      }
    });
    return { ...song, score }; // spread operator copies all song fields, then adds "score"
  });

  // Filter out songs with 0 matches, sort best first, keep top 10
  const matches = scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  // Step 4 — Show mood description
  const description = getMoodDescription(moodWords);
  if (description) {
    descDiv.textContent = description;
    descDiv.classList.remove("hidden");
  } else {
    descDiv.classList.add("hidden");
  }

  // Step 5 — Display results
  resultsDiv.classList.remove("hidden");

  if (matches.length === 0) {
    resultsDiv.innerHTML = `
      <p class="no-results">
        No matches found for "<strong>${moodWords.join(" + ")}</strong>".<br>
        Try: happy, sad, chill, hype, romantic, cool, fierce, dark, cute, dreamy.
      </p>`;
    return;
  }

  // Count line above the list
  const header = `
    <p class="result-header">
      Your mix for "<strong>${moodWords.join(" + ")}</strong>"
      &nbsp;·&nbsp; ${matches.length} song${matches.length > 1 ? "s" : ""}
    </p>`;

  // One row per song
  const list = matches.map((song, i) => `
    <div class="song-item">
      <span class="song-num">${String(i + 1).padStart(2, "0")}</span>
      <div class="song-info">
        <div class="song-title">${song.title}</div>
        <div class="song-artist">${song.artist}</div>
      </div>
      <div class="song-tags">${song.tags.join(", ")}</div>
    </div>
  `).join("");

  resultsDiv.innerHTML = header + list;
}


// ── getMoodDescription() ───────────────────────────────
// Returns the right personal message for your mood words.
// Checks for a preset two-mood combination first.
// Falls back to single-mood descriptions if no combo exists.

function getMoodDescription(moodWords) {
  // Try a two-mood combination key first (e.g. "sad+hopeful")
  if (moodWords.length >= 2) {
    const comboKey = moodWords[0] + "+" + moodWords[1];
    if (combinedDescriptions[comboKey]) {
      return combinedDescriptions[comboKey];
    }
  }

  // Fall back to single-mood description
  return moodDescriptions[moodWords[0]] || null;
}

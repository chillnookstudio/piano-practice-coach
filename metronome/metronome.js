/* =========================================================
   metronome.js — the Metronome page
   Settings are remembered in this browser (ppc.met).
   Links can pre-fill it: index.html?bpm=60&step=4&ladder=1&goal=96
   ========================================================= */
(function (C) {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var KEY = "ppc.met";
  var saved = C.store.get(KEY, {}) || {};

  var m = C.createMetronome({
    bpm: saved.bpm || 60, beats: saved.beats || 4, subdiv: saved.subdiv || 1,
    volume: saved.volume == null ? 0.7 : saved.volume,
    onBeat: onBeat, onBar: onBar
  });

  var ladder = { on: false, start: 60, goal: 96, step: 4, slips: 0 };
  var barsSinceStep = 0;

  /* URL pre-fill (from a plan's "Open the tempo ladder" link) */
  var q = new URLSearchParams(location.search);
  if (q.get("bpm")) {
    var b = C.clampBpm(q.get("bpm"));
    var st = Math.max(1, Math.min(20, parseInt(q.get("step"), 10) || 4));
    m.setBpm(b);
    ladder.start = b; ladder.step = st;
    ladder.goal = C.clampBpm(q.get("goal") || b + st * 8);
    if (q.get("ladder") === "1") ladder.on = true;
  }

  /* ── Display ── */
  function tempoName(b) {
    if (b < 46) return "Grave";
    if (b < 60) return "Largo";
    if (b < 72) return "Adagio";
    if (b < 92) return "Andante";
    if (b < 112) return "Moderato";
    if (b < 140) return "Allegro";
    if (b < 176) return "Vivace";
    return "Presto";
  }
  function show() {
    $("bpm").textContent = m.bpm;
    $("slider").value = m.bpm;
    $("tempoName").textContent = tempoName(m.bpm) + " (roughly)";
    renderTrack();
    C.store.set(KEY, { bpm: m.bpm, beats: m.beats, subdiv: m.subdiv, volume: m.volume });
  }
  function setBpm(n) { m.setBpm(n); show(); }

  function buildBeats() {
    var wrap = $("beats"); wrap.innerHTML = "";
    for (var i = 0; i < m.beats; i++) {
      var d = document.createElement("span"); d.className = "beat-dot"; wrap.appendChild(d);
    }
  }
  function onBeat(beat, sub) {
    if (sub !== 0) return;
    var dots = $("beats").children, d = dots[beat];
    if (!d) return;
    d.classList.toggle("accent", beat === 0 && m.beats > 1);
    d.classList.remove("on"); void d.offsetWidth; d.classList.add("on");
  }
  function onBar() {
    if (!ladder.on || !$("autoOn").checked) return;
    barsSinceStep++;
    if (barsSinceStep >= parseInt($("autoBars").value, 10)) { barsSinceStep = 0; stepUp(true); }
  }

  /* ── Ladder ── */
  function readLadder() {
    ladder.start = C.clampBpm($("lStart").value);
    ladder.goal = C.clampBpm($("lGoal").value);
    ladder.step = Math.max(1, Math.min(20, parseInt($("lStep").value, 10) || 4));
    if (ladder.goal < ladder.start) ladder.goal = ladder.start;
  }
  function rungs() {
    var out = [];
    for (var b = ladder.start; b < ladder.goal; b += ladder.step) out.push(b);
    out.push(ladder.goal);
    return out.slice(0, 40);
  }
  function renderTrack() {
    if (!ladder.on) return;
    var t = $("track"); t.innerHTML = "";
    var r = rungs(), nowIdx = -1;
    r.forEach(function (b, i) { if (m.bpm >= b) nowIdx = i; });
    r.forEach(function (b, i) {
      var s = document.createElement("span");
      s.textContent = b;
      if (i < nowIdx) s.className = "done"; else if (i === nowIdx) s.className = "now";
      t.appendChild(s);
    });
    var st = $("ladderStatus");
    if (m.bpm >= ladder.goal) st.textContent = "You reached your goal tempo. Play it three more times clean to lock it in.";
    else st.textContent = (ladder.goal - m.bpm) + " BPM to go.";
  }
  function stepUp(auto) {
    var nb = Math.min(ladder.goal, m.bpm + ladder.step);
    if (m.bpm >= ladder.goal) { C.toast("Already at your goal."); return; }
    setBpm(nb);
    ladder.slips = 0;
    C.toast((auto ? "Stepping up: " : "Clean. Up to ") + m.bpm + " BPM" + (m.bpm >= ladder.goal ? ". Goal reached!" : "."));
  }
  function stepBack() {
    setBpm(Math.max(ladder.start, m.bpm - ladder.step));
    barsSinceStep = 0;
    C.toast("Back to " + m.bpm + " BPM. Slow is fast.");
  }
  function setLadder(on) {
    ladder.on = on;
    $("ladderOn").checked = on;
    $("ladderBody").hidden = !on;
    if (on) {
      $("lStart").value = ladder.start; $("lGoal").value = ladder.goal; $("lStep").value = ladder.step;
      if (m.bpm < ladder.start || m.bpm > ladder.goal) setBpm(ladder.start);
      renderTrack();
    }
  }

  /* ── Wire up ── */
  $("up").addEventListener("click", function () { setBpm(m.bpm + 1); });
  $("down").addEventListener("click", function () { setBpm(m.bpm - 1); });
  $("plus5").addEventListener("click", function () { setBpm(m.bpm + 5); });
  $("minus5").addEventListener("click", function () { setBpm(m.bpm - 5); });
  $("slider").addEventListener("input", function () { setBpm(this.value); });

  function toggle() {
    var on = m.toggle();
    $("toggle").textContent = on ? "Stop" : "Start";
    barsSinceStep = 0;
    C.keepAwake(on);
  }
  $("toggle").addEventListener("click", toggle);

  var tapper = C.createTapper();
  function tap() {
    var b = tapper();
    var btn = $("tap");
    btn.classList.remove("swap"); void btn.offsetWidth; btn.classList.add("swap");
    if (b) setBpm(b);
  }
  $("tap").addEventListener("click", tap);

  $("beatsSel").value = String(m.beats);
  $("subSel").value = String(m.subdiv);
  $("vol").value = String(m.volume);
  $("beatsSel").addEventListener("change", function () { m.setBeats(parseInt(this.value, 10)); buildBeats(); show(); });
  $("subSel").addEventListener("change", function () { m.setSubdiv(parseInt(this.value, 10)); show(); });
  $("vol").addEventListener("input", function () { m.setVolume(parseFloat(this.value)); show(); });

  $("ladderOn").addEventListener("change", function () { setLadder(this.checked); });
  ["lStart", "lGoal", "lStep"].forEach(function (id) {
    $(id).addEventListener("change", function () {
      readLadder();
      $("lStart").value = ladder.start; $("lGoal").value = ladder.goal; $("lStep").value = ladder.step;
      if (id === "lStart") setBpm(ladder.start); else renderTrack();
    });
  });
  $("clean").addEventListener("click", function () { stepUp(false); });
  $("stepBack").addEventListener("click", stepBack);
  $("lReset").addEventListener("click", function () { setBpm(ladder.start); barsSinceStep = 0; });

  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "select" || tag === "textarea") return;
    if (e.key === " " || e.code === "Space") {
      if (tag === "button") return;   // the button itself handles it
      e.preventDefault(); toggle();
    }
    else if (e.key === "ArrowRight") { e.preventDefault(); setBpm(m.bpm + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); setBpm(m.bpm - 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setBpm(m.bpm + 5); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setBpm(m.bpm - 5); }
    else if (e.key === "t" || e.key === "T") tap();
  });

  buildBeats();
  setLadder(ladder.on);
  show();
})(window.Coach);

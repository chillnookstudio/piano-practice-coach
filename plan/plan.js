/* =========================================================
   plan.js — builds the practice plan and runs the guided session
   ---------------------------------------------------------
   The content (tips, exercises, studies, listening, theory)
   lives in js/data.js. This file only decides how to arrange it.

   HOW THE TIME IS SPLIT  (edit LAYOUT to change it)
     warm  = warm-up minutes
     end   = play-through minutes at the end
     theory/listen = extra blocks (0 = none at that length)
     max   = most challenges that fit; the rest are "saved for next time"
   Whatever time is left is shared between the challenges.
   ========================================================= */

(function (C, D) {
  "use strict";

  var LAYOUT = {
    15: { warm: 3, end: 2, theory: 0, listen: 0, max: 2 },
    30: { warm: 5, end: 4, theory: 3, listen: 0, max: 3 },
    45: { warm: 6, end: 5, theory: 4, listen: 5, max: 4 },
    60: { warm: 8, end: 7, theory: 5, listen: 5, max: 5 }
  };
  var TIMES = [15, 30, 45, 60];
  var LAST_FORM_KEY = "ppc.lastForm";

  var $ = function (id) { return document.getElementById(id); };
  var esc = C.esc;

  /* ── State ─────────────────────────────────────────────── */
  var chosen = [];          // challenges in the order they were picked
  var minutes = 30;
  var plan = null;          // the generated plan

  /* ── Build the chip grids ──────────────────────────────── */
  function chip(label, value, pressed) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "chip";
    b.textContent = label; b.dataset.value = value;
    b.setAttribute("aria-pressed", pressed ? "true" : "false");
    return b;
  }

  function buildForm() {
    var last = C.store.get(LAST_FORM_KEY, {}) || {};
    if (TIMES.indexOf(last.minutes) > -1) minutes = last.minutes;
    var lastGenres = Array.isArray(last.genres) ? last.genres : [];

    var cg = $("challengeGrid");
    D.challengeOrder.forEach(function (name) {
      var b = chip(name, name, false);
      b.addEventListener("click", function () { toggleChallenge(name, b); });
      cg.appendChild(b);
    });

    var gg = $("genreGrid");
    D.genreOrder.forEach(function (name) {
      var b = chip(name, name, lastGenres.indexOf(name) > -1);
      b.addEventListener("click", function () {
        b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
      });
      gg.appendChild(b);
    });

    var tg = $("timeGrid");
    TIMES.forEach(function (t) {
      var b = chip(t + " min", String(t), t === minutes);
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", t === minutes ? "true" : "false");
      b.addEventListener("click", function () {
        minutes = t;
        tg.querySelectorAll(".chip").forEach(function (x) {
          var on = x === b;
          x.setAttribute("aria-pressed", on ? "true" : "false");
          x.setAttribute("aria-checked", on ? "true" : "false");
        });
        updateCount();
      });
      tg.appendChild(b);
    });

    $("pickForMe").addEventListener("click", function () {
      chosen = [];
      cg.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      var pool = D.challengeOrder.slice();
      for (var i = 0; i < 2; i++) {
        var name = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
        var btn = cg.querySelector('[data-value="' + CSS.escape(name) + '"]');
        toggleChallenge(name, btn);
      }
    });

    $("coachForm").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!chosen.length) {
        showError("Pick at least one thing to work on (or tap “Pick two for me”).");
        return;
      }
      showError("");
      var genres = selectedGenres();
      C.store.set(LAST_FORM_KEY, { genres: genres, minutes: minutes });
      plan = buildPlan(chosen.slice(), genres, minutes);
      renderPlan(plan);
      $("results").hidden = false;
      C.reveal($("results"));
      setTimeout(function () {
        $("results").scrollIntoView({ behavior: C.reducedMotion() ? "auto" : "smooth", block: "start" });
      }, 60);
    });

    updateCount();
  }

  function toggleChallenge(name, btn) {
    var i = chosen.indexOf(name);
    if (i > -1) { chosen.splice(i, 1); btn.setAttribute("aria-pressed", "false"); }
    else { chosen.push(name); btn.setAttribute("aria-pressed", "true"); }
    if (chosen.length) showError("");
    updateCount();
  }

  function updateCount() {
    var el = $("challengeCount");
    var max = LAYOUT[minutes].max;
    if (!chosen.length) { el.textContent = ""; return; }
    el.textContent = chosen.length > max
      ? chosen.length + " picked · " + max + " fit in " + minutes + " min, the rest are saved for next time"
      : chosen.length + " picked";
  }

  function selectedGenres() {
    return Array.prototype.map.call(
      document.querySelectorAll('#genreGrid .chip[aria-pressed="true"]'),
      function (b) { return b.dataset.value; });
  }

  function showError(msg) {
    var el = $("formError");
    el.textContent = msg; el.hidden = !msg;
  }

  /* ── Build the plan ────────────────────────────────────── */
  function fitTheory(maxMin) {
    var fits = D.quick.theory.filter(function (t) { return t.minutes <= Math.max(maxMin, 3); });
    return C.pick(fits.length ? fits : D.quick.theory);
  }

  function buildPlan(picks, genres, total) {
    var L = LAYOUT[total];
    var focus = picks.slice(0, L.max);
    var deferred = picks.slice(L.max);
    var genre = genres[0] || null;
    var G = genre ? D.genres[genre] : null;

    // Listening + theory content (genre first, then challenge-based fallback)
    var listen = null;
    if (G && G.listen && G.listen.length) listen = C.pick(G.listen);
    if (!listen) {
      for (var i = 0; i < focus.length && !listen; i++) listen = D.challenges[focus[i]].listen || null;
    }
    var theory = (G && G.theory) ? G.theory : fitTheory(L.theory || 3);

    // Warm-up: one (or two for longer sessions)
    var warmPool = D.warmups.slice();
    var warm1 = warmPool.splice(Math.floor(Math.random() * warmPool.length), 1)[0];
    var warm2 = L.warm >= 6 && warmPool.length ? C.pick(warmPool) : null;

    var blocks = [];
    blocks.push({
      kind: "warmup", label: "Warm-up", minutes: L.warm,
      title: warm2 ? warm1.name + " + " + warm2.name : warm1.name,
      lines: [warm1.how].concat(warm2 ? [warm2.how] : []),
      sources: [warm1.based_on, warm2 && warm2.based_on].filter(Boolean)
    });

    // If there's nothing to listen to / no theory, that time goes to the challenges
    var listenMin = listen ? L.listen : 0;
    var theoryMin = theory ? L.theory : 0;
    var avail = total - L.warm - L.end - theoryMin - listenMin;
    var base = Math.floor(avail / focus.length), extra = avail - base * focus.length;
    var listenAfter = Math.ceil(focus.length / 2);

    focus.forEach(function (name, idx) {
      var c = D.challenges[name];
      blocks.push({
        kind: "focus", label: "Focus " + (idx + 1), minutes: base + (idx < extra ? 1 : 0),
        title: name, challenge: name,
        tip: c.tip, exercise: c.exercise, study: c.study || null, tempo: c.tempo || null
      });
      if (listenMin && idx + 1 === listenAfter) {
        blocks.push(listenBlock(listen, listenMin));
      }
    });

    if (theoryMin) {
      blocks.push({ kind: "theory", label: "Theory", minutes: theoryMin, title: theory.title, lines: [theory.how] });
    }

    var nerves = picks.indexOf("Performance Nerves") > -1;
    blocks.push({
      kind: "play", label: nerves ? "Mock performance" : "Play-through", minutes: L.end,
      title: nerves ? "Perform it, start to finish" : "Play it through",
      lines: nerves
        ? ["Stand up, walk to the bench, bow if you like, and play your piece (or a section) as if someone is listening. No stopping, no fixing.",
           "Afterwards, name one thing that went well before anything you'd change."]
        : ["Play your piece, or the section you're learning, from start to finish without stopping. Keep going through any slips.",
           "Notice one thing that's better than when you started today."]
    });

    // Times on the clock (0:00–0:05 …)
    var t = 0;
    blocks.forEach(function (b) { b.start = t; t += b.minutes; b.end = t; });

    return {
      minutes: total, genre: genre, genres: genres, focus: focus, deferred: deferred,
      blocks: blocks, listen: listen, theory: theory,
      motivation: C.pick(D.motivations),
      fact: G ? { text: G.fact, source: G.source_line } : null,
      created: new Date()
    };
  }

  function listenBlock(l, mins) {
    return {
      kind: "listen", label: "Listening break", minutes: mins,
      title: l.piece + (l.performer && l.performer !== "any" ? " · " + l.performer : ""),
      lines: [l.notice, "Hands off the keys. This is also a rest for your hands."],
      link: l.search
    };
  }

  /* ── Render the plan ───────────────────────────────────── */
  function hm(m) { return Math.floor(m / 60) ? Math.floor(m / 60) + ":" + pad(m % 60) : "0:" + pad(m); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function linkOut(url, text) {
    if (!url || !/^https:\/\//.test(url)) return "";
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(text) + ' <span aria-hidden="true">↗</span></a>';
  }

  function metLink(tempo) {
    var q = "?bpm=" + tempo.start + "&step=" + (tempo.step || 4) + "&ladder=1";
    return '<a href="../metronome/index.html' + q + '">Open the tempo ladder at ' + tempo.start + ' BPM</a>';
  }

  function renderPlan(p) {
    $("planMinutes").textContent = p.minutes;
    var sum = p.focus.join(", ");
    $("planSummary").textContent = "Focus: " + sum + (p.genre ? " · " + p.genres.join(", ") : "");

    // Timeline
    var tl = $("timeline"); tl.innerHTML = "";
    p.blocks.forEach(function (b, i) {
      var li = document.createElement("li");
      li.className = "tl-item tl-" + b.kind + " reveal";
      li.style.setProperty("--d", i);
      li.innerHTML =
        '<span class="tl-time">' + hm(b.start) + "–" + hm(b.end) + '</span>' +
        '<span class="tl-body"><span class="tl-label">' + esc(b.label) + " · " + b.minutes + ' min</span>' +
        '<span class="tl-title">' + esc(b.title) + '</span></span>';
      tl.appendChild(li);
    });
    var def = $("deferred");
    if (p.deferred.length) {
      def.textContent = "Saved for next time (didn't fit in " + p.minutes + " minutes): " + p.deferred.join(", ") + ".";
      def.hidden = false;
    } else def.hidden = true;

    // Tips + exercises
    var tips = $("tipsList"), ex = $("exercisesList");
    tips.innerHTML = ""; ex.innerHTML = "";
    p.focus.forEach(function (name, i) {
      var c = D.challenges[name];
      var li = document.createElement("li");
      li.className = "reveal"; li.style.setProperty("--d", i);
      li.innerHTML = "<span><strong>" + esc(name) + ":</strong> " + esc(c.tip) + "</span>";
      tips.appendChild(li);

      var li2 = document.createElement("li");
      li2.className = "reveal"; li2.style.setProperty("--d", i);
      var extraHtml = "";
      if (c.study) {
        extraHtml += '<span class="ex-extra"><em>Go further:</em> ' + esc(c.study.work) +
          (c.study.level ? ' <span class="meta">(' + esc(c.study.level) + ")</span>" : "") +
          ". " + esc(c.study.why) + " " + linkOut(c.study.imslp, "Free score on IMSLP") + "</span>";
      }
      if (c.tempo) extraHtml += '<span class="ex-extra no-print">' + metLink(c.tempo) + "</span>";
      li2.innerHTML = "<span><strong>" + esc(name) + ":</strong> " + esc(c.exercise) + extraHtml + "</span>";
      ex.appendChild(li2);
    });

    // Listening
    var l = p.listen;
    $("listenCard").hidden = !l;
    if (l) {
      $("listenBody").innerHTML =
        '<h3 class="card-title">' + esc(l.piece) + (l.performer && l.performer !== "any" ? ' <span class="meta">· ' + esc(l.performer) + "</span>" : "") + "</h3>" +
        '<p class="body-text">' + esc(l.notice) + "</p>" +
        '<p class="card-link no-print">' + linkOut(l.search, "Find a recording") + "</p>";
    }

    // Theory
    var th = p.theory;
    $("theoryCard").hidden = !th;
    if (th) {
      $("theoryBody").innerHTML = '<h3 class="card-title">' + esc(th.title) + '</h3><p class="body-text">' + esc(th.how) + "</p>";
    }

    $("motivationText").textContent = p.motivation;

    var fc = $("funFactCard");
    if (p.fact) {
      $("funFactText").textContent = p.fact.text;
      $("funFactSource").textContent = p.fact.source;
      fc.hidden = false;
    } else fc.hidden = true;

    // Re-run the fade-ins for the fresh content
    document.querySelectorAll("#results .reveal").forEach(function (el) { el.classList.remove("in"); });
    document.querySelectorAll("#results .plan-card").forEach(function (el, i) {
      el.classList.add("reveal"); el.classList.remove("in"); el.style.setProperty("--d", Math.min(i, 3));
    });
  }

  /* ── Copy + print ──────────────────────────────────────── */
  function planText(p) {
    var lines = [];
    var d = p.created.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
    lines.push("PIANO PRACTICE PLAN · " + p.minutes + " minutes · " + d);
    lines.push("Focus: " + p.focus.join(", ") + (p.genre ? "   Genre: " + p.genres.join(", ") : ""));
    lines.push("");
    p.blocks.forEach(function (b, i) {
      lines.push((i + 1) + ". " + b.label + " (" + b.minutes + " min): " + b.title);
      if (b.kind === "focus") {
        lines.push("   Tip: " + b.tip);
        lines.push("   Exercise: " + b.exercise);
        if (b.study) lines.push("   Go further: " + b.study.work + (b.study.imslp ? " (free score: " + b.study.imslp + ")" : ""));
        if (b.tempo) lines.push("   Tempo ladder: start at " + b.tempo.start + " BPM, +" + b.tempo.step + " after each clean repetition.");
      } else {
        (b.lines || []).forEach(function (x) { lines.push("   " + x); });
        if (b.link) lines.push("   Listen: " + b.link);
      }
    });
    if (p.deferred.length) { lines.push(""); lines.push("Next time: " + p.deferred.join(", ")); }
    if (p.theory && !p.blocks.some(function (b) { return b.kind === "theory"; })) {
      lines.push(""); lines.push("Theory moment: " + p.theory.title + ". " + p.theory.how);
    }
    if (p.listen && !p.blocks.some(function (b) { return b.kind === "listen"; })) {
      lines.push(""); lines.push("Listening challenge: " + p.listen.piece + ". " + p.listen.notice);
    }
    lines.push(""); lines.push("“" + p.motivation + "”");
    lines.push(""); lines.push("Made with Piano Practice Coach");
    return lines.join("\n");
  }

  /* ── Reset buttons ─────────────────────────────────────── */
  function clearChallenges() {
    chosen = [];
    document.querySelectorAll("#challengeGrid .chip").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
    updateCount();
    $("results").hidden = true;
  }

  /* ══════════════════════════════════════════════════════
     GUIDED SESSION
     ══════════════════════════════════════════════════════ */
  var S = null;               // session state
  var RING = 2 * Math.PI * 54;
  var met = null, mmStep = 4;

  function startSession() {
    if (!plan) return;
    S = { i: 0, total: 0, remaining: 0, running: false, endAt: 0, spent: 0, lastTick: 0, finished: false, timer: null };
    $("coachForm").hidden = true; $("results").hidden = true; $("planHead").hidden = true;
    $("session").hidden = false;
    buildProgress();
    loadBlock(0);
    window.scrollTo(0, 0);
    C.keepAwake(true);
  }

  function buildProgress() {
    var bar = $("sessProgress"); bar.innerHTML = "";
    plan.blocks.forEach(function (b) {
      var s = document.createElement("span");
      s.style.flexGrow = b.minutes;
      s.innerHTML = "<i></i>";
      bar.appendChild(s);
    });
  }

  function loadBlock(i) {
    stopTimer();
    if (met) met.stop();
    S.i = i; S.finished = false;
    var b = plan.blocks[i];
    S.total = b.minutes * 60; S.remaining = S.total;

    $("sessStep").textContent = "Block " + (i + 1) + " of " + plan.blocks.length;
    $("sessKind").textContent = b.label + " · " + b.minutes + " min";
    $("sessTitle").textContent = b.title;

    var lines = $("sessLines"); lines.innerHTML = "";
    function add(html) { var li = document.createElement("li"); li.innerHTML = "<span>" + html + "</span>"; lines.appendChild(li); }
    if (b.kind === "focus") {
      add("<strong>Exercise:</strong> " + esc(b.exercise));
      add("<strong>Keep in mind:</strong> " + esc(b.tip));
      if (b.study) add("<strong>Go further:</strong> " + esc(b.study.work) + ". " + esc(b.study.why) + " " + linkOut(b.study.imslp, "Free score"));
    } else {
      (b.lines || []).forEach(function (x) { add(esc(x)); });
      if (b.link) add(linkOut(b.link, "Find a recording (opens a new tab)"));
    }

    var ph = $("sessPhase");
    ph.hidden = b.kind !== "focus";
    ph.textContent = "First half: the exercise, slowly.";
    ph.classList.remove("switched");

    // Mini metronome
    var mm = $("miniMet");
    if (b.tempo) {
      mm.hidden = false;
      mmStep = b.tempo.step || 4;
      met = met || C.createMetronome({ onBeat: pulse });
      met.setBpm(b.tempo.start);
      $("mmBpm").textContent = met.bpm;
      $("mmStep").textContent = "+" + mmStep;
      $("mmToggle").textContent = "Start click";
      $("mmNote").textContent = b.tempo.note || "Each time you play it cleanly, tap “Clean ✓” to step up. Slip twice? Step back.";
    } else mm.hidden = true;

    var next = plan.blocks[i + 1];
    $("sessUpNext").textContent = next ? "Up next: " + next.label + " · " + next.title : "Last block. Finish strong.";
    $("sessBack").disabled = i === 0;
    $("sessNext").textContent = next ? "Next ›" : "Finish ›";
    $("sessPlay").textContent = "Start";
    $("sessMain").classList.remove("time-up");
    setStatus("Ready");

    // progress segments
    var segs = $("sessProgress").children;
    for (var k = 0; k < segs.length; k++) {
      segs[k].className = k < i ? "done" : k === i ? "now" : "";
      segs[k].firstChild.style.width = k < i ? "100%" : "0%";
    }
    draw();

    // little fade for the new block
    var main = $("sessMain");
    main.classList.remove("fade-up"); void main.offsetWidth; main.classList.add("fade-up");
  }

  function setStatus(t) { $("sessStatus").textContent = t; }

  function draw() {
    $("sessTime").textContent = C.clock(S.remaining);
    var frac = S.total ? S.remaining / S.total : 0;
    $("ringFill").style.strokeDasharray = RING;
    $("ringFill").style.strokeDashoffset = RING * (1 - frac);
    var seg = $("sessProgress").children[S.i];
    if (seg) seg.firstChild.style.width = ((1 - frac) * 100) + "%";

    var b = plan.blocks[S.i];
    if (b.kind === "focus" && S.remaining <= S.total / 2) {
      var ph = $("sessPhase");
      if (!ph.classList.contains("switched")) {
        ph.textContent = "Second half: use it on the hardest spot in your own piece.";
        ph.classList.add("switched");
      }
    }
  }

  function play() {
    if (S.finished) return;
    S.running = true;
    S.endAt = Date.now() + S.remaining * 1000;
    S.lastTick = Date.now();
    $("sessPlay").textContent = "Pause";
    setStatus("Practicing");
    C.getAudio();   // unlock sound on this tap
    S.timer = setInterval(tick, 250);
  }
  function pause() {
    stopTimer();
    $("sessPlay").textContent = "Resume";
    setStatus("Paused");
  }
  function stopTimer() {
    if (S && S.timer) { clearInterval(S.timer); S.timer = null; }
    if (S && S.running) { S.spent += (Date.now() - S.lastTick) / 1000; S.running = false; }
  }
  function tick() {
    var now = Date.now();
    // count real practice time, but never more than was left in the block
    S.spent += Math.min(now - S.lastTick, S.remaining * 1000 + 250) / 1000; S.lastTick = now;
    S.remaining = Math.max(0, (S.endAt - now) / 1000);
    draw();
    if (S.remaining <= 0) timeUp();
  }
  function timeUp() {
    stopTimer();
    S.finished = true;
    $("sessPlay").textContent = "Done";
    setStatus("Time's up");
    $("sessMain").classList.add("time-up");
    if (met) met.stop(), $("mmToggle").textContent = "Start click";
    if ($("sessChime").checked) C.doneChime();
    $("sessNext").focus();
  }

  function nextBlock() {
    if (S.i + 1 < plan.blocks.length) loadBlock(S.i + 1);
    else finishSession();
  }

  function finishSession() {
    stopTimer();
    if (met) met.stop();
    C.keepAwake(false);
    var mins = Math.max(1, Math.round(S.spent / 60));
    S.loggedMinutes = mins;
    $("session").hidden = true;
    $("done").hidden = false;
    $("doneSummary").textContent = "You practiced for about " + mins + " minute" + (mins === 1 ? "" : "s") +
      " on " + plan.focus.join(", ") + ".";
    $("doneTitle").textContent = C.pick(["Nice work.", "That's a session.", "Well played.", "Good practice."]);
    window.scrollTo(0, 0);
  }

  function endEarly() {
    if (!S) return;
    if (S.spent < 30) { exitSession(); return; }
    if (confirm("End the session now? You can still log what you did.")) finishSession();
  }

  function exitSession() {
    stopTimer();
    if (met) met.stop();
    C.keepAwake(false);
    S = null;
    $("session").hidden = true; $("done").hidden = true;
    $("coachForm").hidden = false; $("results").hidden = false; $("planHead").hidden = false;
    document.querySelectorAll("#results .reveal").forEach(function (el) { el.classList.add("in"); });
    $("results").scrollIntoView({ block: "start" });
  }

  /* Mini metronome pulse */
  function pulse(beat) {
    var dot = $("mmDot");
    dot.classList.toggle("accent", beat === 0);
    dot.classList.remove("on"); void dot.offsetWidth; dot.classList.add("on");
  }

  function wireSession() {
    $("startSession").addEventListener("click", startSession);
    $("sessPlay").addEventListener("click", function () {
      if (S.finished) { nextBlock(); return; }
      S.running ? pause() : play();
    });
    $("sessNext").addEventListener("click", nextBlock);
    $("sessBack").addEventListener("click", function () { if (S.i > 0) loadBlock(S.i - 1); });
    $("sessPlus").addEventListener("click", function () {
      S.total += 60; S.remaining += 60; S.endAt += 60000;
      if (S.finished) { S.finished = false; $("sessMain").classList.remove("time-up"); $("sessPlay").textContent = "Resume"; setStatus("Paused"); }
      draw();
    });
    $("sessEnd").addEventListener("click", endEarly);

    $("mmToggle").addEventListener("click", function () {
      if (!met) return;
      $("mmToggle").textContent = met.toggle() ? "Stop click" : "Start click";
    });
    function setMm(n) { $("mmBpm").textContent = met.setBpm(n); }
    $("mmUp").addEventListener("click", function () { setMm(met.bpm + 1); });
    $("mmDown").addEventListener("click", function () { setMm(met.bpm - 1); });
    $("mmClean").addEventListener("click", function () { setMm(met.bpm + mmStep); C.toast("Clean. Up to " + met.bpm + " BPM."); });
    $("mmBackStep").addEventListener("click", function () { setMm(met.bpm - mmStep); C.toast("Back to " + met.bpm + " BPM. Slow is fast."); });

    // Done screen
    var feel = "";
    var fg = $("feelGrid");
    fg.querySelectorAll(".chip").forEach(function (b) {
      b.addEventListener("click", function () {
        feel = b.dataset.feel;
        fg.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      });
    });
    $("saveLog").addEventListener("click", function () {
      var ok = C.log.add({ minutes: S.loggedMinutes, focus: plan.focus, kind: "session", feel: feel, note: $("doneNote").value });
      $("done").innerHTML = ok
        ? '<p class="eyebrow">Saved</p><h2 class="done-title fade-up">It\'s in your log.</h2><div class="btn-row"><a class="btn" href="../log/index.html">See my log</a><a class="btn btn-ghost" href="index.html">New plan</a></div>'
        : '<p class="eyebrow">Couldn\'t save</p><h2 class="done-title">This browser blocked saving.</h2><p class="note">Private browsing can do this. Your practice still counts.</p><div class="btn-row"><a class="btn btn-ghost" href="index.html">New plan</a></div>';
    });
    $("skipLog").addEventListener("click", exitSession);

    window.addEventListener("beforeunload", function (e) {
      if (S && S.spent > 30 && !$("session").hidden) { e.preventDefault(); e.returnValue = ""; }
    });
    document.addEventListener("visibilitychange", function () {
      if (S && document.visibilityState === "visible" && !$("session").hidden) C.keepAwake(true);
    });
  }

  /* ── Init ──────────────────────────────────────────────── */
  buildForm();
  wireSession();
  $("copyPlan").addEventListener("click", function () {
    C.copy(planText(plan)).then(function (ok) { C.toast(ok ? "Plan copied." : "Couldn't copy. Try Print instead."); });
  });
  $("printPlan").addEventListener("click", function () {
    document.querySelectorAll("#results .reveal").forEach(function (el) { el.classList.add("in"); });
    window.print();
  });
  $("keepReset").addEventListener("click", function () {
    clearChallenges();
    $("challengeGrid").scrollIntoView({ behavior: C.reducedMotion() ? "auto" : "smooth", block: "center" });
  });
  $("fullReset").addEventListener("click", function () {
    clearChallenges();
    document.querySelectorAll("#genreGrid .chip").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
    C.store.remove(LAST_FORM_KEY);
    window.scrollTo({ top: 0, behavior: C.reducedMotion() ? "auto" : "smooth" });
  });
})(window.Coach, window.PPC_DATA);

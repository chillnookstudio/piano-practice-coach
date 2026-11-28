/* quick.js — random short challenges (playing, listening, theory) */
(function (C, D) {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var LABEL = { play: "Playing", listen: "Listening", theory: "Theory" };
  var IMSLP_TIP = "It's free and public domain. On IMSLP, skip the “Purchase” buttons: click the blue score title, tap “I understand,” and wait about 15 seconds for the free download. No account needed.";
  var kind = "play", maxMin = 99, current = null, lastKey = "";
  var RING = 2 * Math.PI * 54;
  var T = { total: 0, endAt: 0, remaining: 0, timer: null, running: false };

  function pool() {
    var kinds = kind === "any" ? ["play", "listen", "theory"] : [kind];
    var out = [];
    kinds.forEach(function (k) {
      (D.quick[k] || []).forEach(function (item) {
        if ((item.minutes || 5) <= maxMin) out.push({ k: k, item: item });
      });
    });
    return out;
  }

  function linkOut(url, text) {
    if (!url || !/^https:\/\//.test(url)) return "";
    return '<a href="' + C.esc(url) + '" target="_blank" rel="noopener noreferrer">' + C.esc(text) + ' <span aria-hidden="true">↗</span></a>';
  }

  function draw() {
    var p = pool();
    if (!p.length) { maxMin = 99; setPressed("times", "max", "99"); p = pool(); }
    var choice, tries = 0;
    do { choice = C.pick(p); tries++; } while (p.length > 1 && choice.k + choice.item.title === lastKey && tries < 10);
    lastKey = choice.k + choice.item.title;
    current = choice;
    stopTimer(); $("qTimer").hidden = true; $("qStart").hidden = false;

    var it = choice.item;
    $("qKind").textContent = LABEL[choice.k];
    $("qTitle").textContent = it.title;
    var meta = (it.minutes || 5) + " min";
    if (choice.k === "listen" && it.piece) meta += " · " + it.piece;
    if (choice.k === "play" && it.source && !/standard practice/i.test(it.source)) meta += " · " + it.source;
    $("qMeta").textContent = meta;
    $("qHow").textContent = choice.k === "listen" ? (it.notice || it.how || "") : (it.how || "");
    var link = "";
    if (choice.k === "listen") link = linkOut(it.search, "Find a recording");
    else if (it.imslp) link = linkOut(it.imslp, "Free score on IMSLP") +
      '<span class="imslp-tip">' + IMSLP_TIP + '</span>';
    $("qLink").innerHTML = link;
    $("qLink").hidden = !link;

    var card = $("qCard");
    card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap");
  }

  function setPressed(groupId, attr, val) {
    document.querySelectorAll("#" + groupId + " .chip").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset[attr] === val ? "true" : "false");
    });
  }

  /* ── Timer ── */
  function startTimer() {
    T.total = (current.item.minutes || 5) * 60;
    T.remaining = T.total;
    $("qTimer").hidden = false; $("qStart").hidden = true;
    C.getAudio();
    resume();
    C.keepAwake(true);
  }
  function resume() {
    T.endAt = Date.now() + T.remaining * 1000;
    T.running = true;
    $("qPause").textContent = "Pause";
    clearInterval(T.timer);
    T.timer = setInterval(tick, 250);
    tick();
  }
  function pause() {
    T.running = false; clearInterval(T.timer); T.timer = null;
    $("qPause").textContent = "Resume";
  }
  function stopTimer() { clearInterval(T.timer); T.timer = null; T.running = false; C.keepAwake(false); }
  function tick() {
    T.remaining = Math.max(0, (T.endAt - Date.now()) / 1000);
    $("qTime").textContent = C.clock(T.remaining);
    $("qRing").style.strokeDasharray = RING;
    $("qRing").style.strokeDashoffset = RING * (1 - T.remaining / T.total);
    if (T.remaining <= 0) {
      stopTimer();
      $("qPause").textContent = "Time's up";
      $("qCard").classList.add("time-up");
      C.doneChime();
    }
  }

  /* ── Wire ── */
  document.querySelectorAll("#kinds .chip").forEach(function (b) {
    b.addEventListener("click", function () { kind = b.dataset.kind; setPressed("kinds", "kind", kind); draw(); });
  });
  document.querySelectorAll("#times .chip").forEach(function (b) {
    b.addEventListener("click", function () { maxMin = parseInt(b.dataset.max, 10); setPressed("times", "max", b.dataset.max); draw(); });
  });
  $("qAnother").addEventListener("click", function () { $("qCard").classList.remove("time-up"); draw(); });
  $("qStart").addEventListener("click", startTimer);
  $("qPause").addEventListener("click", function () {
    if (T.remaining <= 0) return;
    T.running ? pause() : resume();
  });
  $("qDone").addEventListener("click", function () {
    var mins = current.item.minutes || 5;
    if (T.total) mins = Math.max(1, Math.round((T.total - T.remaining) / 60)) || mins;
    var ok = C.log.add({ minutes: mins, focus: [LABEL[current.k] + ": " + current.item.title], kind: "quick" });
    C.toast(ok ? "Logged " + mins + " min. Nice." : "Couldn't save (private mode?).");
    stopTimer(); T.total = 0;
    $("qCard").classList.remove("time-up");
    draw();
  });

  draw();
})(window.Coach, window.PPC_DATA);

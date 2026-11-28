/* =========================================================
   metronome-engine.js — an accurate click track
   ---------------------------------------------------------
   Used by the Metronome page and by guided practice sessions.

   How it stays steady: instead of "play a click every X ms"
   (which drifts), a fast timer looks 0.1 s ahead and books
   each click on the audio clock, which is sample-accurate.

   Usage:
     var m = Coach.createMetronome({ bpm: 60, beats: 4, onBeat: fn });
     m.start();  m.setBpm(72);  m.stop();
   ========================================================= */

window.Coach = window.Coach || {};

(function (C) {
  "use strict";

  var MIN = 30, MAX = 240;
  var LOOKAHEAD = 0.1;   // seconds of clicks booked in advance

  /* One short click. Accent = higher, louder. Sub = quiet tick. */
  function click(ctx, out, time, kind) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    var freq = kind === "accent" ? 1568 : kind === "beat" ? 1175 : 880;
    var vol = kind === "accent" ? 0.9 : kind === "beat" ? 0.6 : 0.28;
    o.type = "triangle";
    o.frequency.setValueAtTime(freq, time);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(vol, time + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);
    o.connect(g); g.connect(out);
    o.start(time); o.stop(time + 0.07);
  }

  C.clampBpm = function (n) {
    n = Math.round(Number(n) || 60);
    return Math.min(MAX, Math.max(MIN, n));
  };
  C.BPM_MIN = MIN; C.BPM_MAX = MAX;

  C.createMetronome = function (opts) {
    opts = opts || {};
    var m = {
      bpm: C.clampBpm(opts.bpm || 60),
      beats: opts.beats || 4,          // beats per bar (1 = no accent)
      subdiv: opts.subdiv || 1,        // 1 = quarters, 2 = eighths, 3 = triplets, 4 = sixteenths
      accent: opts.accent !== false,
      volume: opts.volume == null ? 0.7 : opts.volume,
      running: false,
      onBeat: opts.onBeat || null,     // (beatIndex, subIndex, barNumber)
      onBar: opts.onBar || null        // (barNumber) — called at the start of each new bar
    };

    var ctx = null, out = null, nextTime = 0, beat = 0, sub = 0, bar = 0;
    var queue = [], raf = null, worker = null, interval = null;

    function schedule() {
      while (nextTime < ctx.currentTime + LOOKAHEAD) {
        var kind = sub > 0 ? "sub" : (beat === 0 && m.accent && m.beats > 1 ? "accent" : "beat");
        click(ctx, out, nextTime, kind);
        queue.push({ time: nextTime, beat: beat, sub: sub, bar: bar });
        // advance
        nextTime += 60 / m.bpm / m.subdiv;
        sub++;
        if (sub >= m.subdiv) {
          sub = 0; beat++;
          if (beat >= m.beats) { beat = 0; bar++; }
        }
      }
    }

    function draw() {
      var now = ctx.currentTime;
      while (queue.length && queue[0].time <= now) {
        var q = queue.shift();
        if (q.sub === 0 && q.beat === 0 && m.onBar && q.bar > 0) m.onBar(q.bar);
        if (m.onBeat) m.onBeat(q.beat, q.sub, q.bar);
      }
      raf = requestAnimationFrame(draw);
    }

    function startTimer() {
      try {
        if (location.protocol !== "file:") {
          var url = new URL("tick-worker.js", document.querySelector('script[src*="metronome-engine.js"]').src);
          worker = new Worker(url);
          worker.onmessage = schedule;
          worker.postMessage("start");
          return;
        }
      } catch (e) { worker = null; }
      interval = setInterval(schedule, 25);   // fallback
    }
    function stopTimer() {
      if (worker) { worker.postMessage("stop"); worker.terminate(); worker = null; }
      if (interval) { clearInterval(interval); interval = null; }
    }

    m.start = function () {
      if (m.running) return;
      ctx = C.getAudio(); if (!ctx) return;
      if (!out) { out = ctx.createGain(); out.connect(ctx.destination); }
      out.gain.value = m.volume;
      beat = 0; sub = 0; bar = 0; queue = [];
      nextTime = ctx.currentTime + 0.06;
      m.running = true;
      schedule();
      startTimer();
      draw();
    };

    m.stop = function () {
      if (!m.running) return;
      m.running = false;
      stopTimer();
      cancelAnimationFrame(raf); raf = null;
      queue = [];
    };

    m.toggle = function () { m.running ? m.stop() : m.start(); return m.running; };

    m.setBpm = function (n) { m.bpm = C.clampBpm(n); return m.bpm; };
    m.setVolume = function (v) { m.volume = v; if (out) out.gain.value = v; };
    m.setBeats = function (b) { m.beats = b; if (beat >= b) beat = 0; };
    m.setSubdiv = function (s) { m.subdiv = s; sub = 0; };

    return m;
  };

  /* Tap tempo: call tap() on each tap, returns a BPM once there are 2+ taps */
  C.createTapper = function () {
    var taps = [];
    return function tap() {
      var now = performance.now();
      if (taps.length && now - taps[taps.length - 1] > 2000) taps = [];
      taps.push(now);
      if (taps.length > 5) taps.shift();
      if (taps.length < 2) return null;
      var total = 0;
      for (var i = 1; i < taps.length; i++) total += taps[i] - taps[i - 1];
      return C.clampBpm(60000 / (total / (taps.length - 1)));
    };
  };
})(window.Coach);

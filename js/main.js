/* =========================================================
   main.js — small shared helpers, loaded on every page
   ---------------------------------------------------------
   Everything lives on one object called `Coach` so the page
   scripts can share helpers without stepping on each other.
   ========================================================= */

window.Coach = window.Coach || {};

(function (C) {
  "use strict";

  /* Does this person prefer less motion? (a phone/computer setting) */
  C.reducedMotion = function () {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  };

  /* Safe storage: works even in private mode or when storage is blocked.
     Everything is saved ONLY in this browser, never sent anywhere. */
  C.store = {
    get: function (key, fallback) {
      try {
        var raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (e) { return false; }
    },
    remove: function (key) { try { localStorage.removeItem(key); } catch (e) {} }
  };

  /* Escape text before putting it into HTML */
  C.esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  C.pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };

  /* Date as YYYY-MM-DD in the person's own time zone */
  C.today = function (d) {
    d = d || new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  };

  /* Small message at the bottom of the screen */
  var toastEl = null, toastTimer = null;
  C.toast = function (msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2400);
  };

  /* Copy text to the clipboard (with an old-browser fallback) */
  C.copy = function (text) {
    // Try the classic way first, while we're still inside the tap
    // (browsers only allow copying right after a click).
    if (fallback()) return Promise.resolve(true);
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return false; });
    }
    return Promise.resolve(false);
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      return ok;
    }
  };

  /* ── Sound: one shared audio engine for the whole site ── */
  var audioCtx = null;
  C.getAudio = function () {
    if (!audioCtx) {
      var A = window.AudioContext || window.webkitAudioContext;
      if (!A) return null;
      audioCtx = new A();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  };

  /* A soft bell (stacked sine overtones that fade out) */
  C.chime = function (opts) {
    opts = Object.assign({ pitch: 523.25, volume: 0.09, length: 2.4, delay: 0 }, opts);
    var ctx = C.getAudio(); if (!ctx) return;
    var t = ctx.currentTime + opts.delay;
    var env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(opts.volume, t + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, t + opts.length);
    env.connect(ctx.destination);
    [[1, 1], [2.01, 0.25], [3.02, 0.08]].forEach(function (p) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = opts.pitch * p[0]; g.gain.value = p[1];
      o.connect(g); g.connect(env); o.start(t); o.stop(t + opts.length + 0.1);
    });
  };
  /* Three rising notes: "time's up" */
  C.doneChime = function () {
    C.chime({ pitch: 523.25 });
    C.chime({ pitch: 659.25, delay: 0.28 });
    C.chime({ pitch: 783.99, delay: 0.56, length: 3 });
  };

  /* Keep the screen awake during a session or timer (if the browser allows) */
  var wakeLock = null;
  C.keepAwake = function (on) {
    try {
      if (on && "wakeLock" in navigator && !wakeLock) {
        navigator.wakeLock.request("screen").then(function (l) {
          wakeLock = l; l.addEventListener("release", function () { wakeLock = null; });
        }).catch(function () {});
      } else if (!on && wakeLock) { wakeLock.release(); wakeLock = null; }
    } catch (e) {}
  };

  /* Format seconds as m:ss */
  C.clock = function (sec) {
    sec = Math.max(0, Math.ceil(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  };

  /* Fade things in as they appear */
  C.reveal = function (root) {
    var els = (root || document).querySelectorAll(".reveal:not(.in)");
    if (C.reducedMotion() || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { io.observe(el); });
  };

  /* Theme toggle button (in every header) */
  function setupTheme() {
    var btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    function label() {
      var light = document.documentElement.getAttribute("data-theme") === "light";
      btn.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
      btn.title = light ? "Dark mode" : "Light mode (for bright practice rooms)";
    }
    label();
    btn.addEventListener("click", function () {
      var light = document.documentElement.getAttribute("data-theme") === "light";
      var next = light ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("ppc.theme", next); } catch (e) {}
      label();
    });
  }

  /* Offline mode / install as an app (only on a real web address,
     not when you double-click a file). sw.js is one folder up. */
  (function () {
    if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
    var swUrl = new URL("../sw.js", document.currentScript.src);
    window.addEventListener("load", function () {
      navigator.serviceWorker.register(swUrl).catch(function () {});
    });
  })();

  document.addEventListener("DOMContentLoaded", function () {
    setupTheme();
    C.reveal();
  });
})(window.Coach);

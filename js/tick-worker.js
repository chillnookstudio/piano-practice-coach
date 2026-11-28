/* tick-worker.js — a tiny background timer for the metronome.
   Timers inside a "worker" keep ticking steadily even when the
   page is in a background tab (e.g. while you look at a score). */
var timer = null;
self.onmessage = function (e) {
  if (e.data === "start") {
    clearInterval(timer);
    timer = setInterval(function () { self.postMessage("tick"); }, 25);
  } else if (e.data === "stop") {
    clearInterval(timer); timer = null;
  }
};

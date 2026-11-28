/* home.js — shows your streak on the home page, if you have one */
(function (C) {
  "use strict";
  var el = document.getElementById("streakLine");
  if (!el || !C.log) return;
  var s = C.log.streak();
  if (s > 0) {
    el.textContent = s === 1
      ? (C.log.practicedToday() ? "You practiced today. Nice." : "1-day streak. Keep it going today.")
      : s + " days in a row" + (C.log.practicedToday() ? ". Lovely." : ". Keep it going today.");
    el.hidden = false;
  }
})(window.Coach);

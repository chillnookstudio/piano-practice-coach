/* =========================================================
   log-store.js — the practice log, saved in this browser only
   ---------------------------------------------------------
   Each entry:
     { id, date: "YYYY-MM-DD", minutes, focus: [..], kind, feel, note }
     kind: "session" (guided plan), "quick" (random challenge), "manual"
     feel: "rough" | "okay" | "great" | ""
   Nothing here ever leaves the device.
   ========================================================= */

window.Coach = window.Coach || {};

(function (C) {
  "use strict";
  var KEY = "ppc.log.v1";
  var MAX_ENTRIES = 2000;

  function all() {
    var list = C.store.get(KEY, []);
    return Array.isArray(list) ? list.filter(function (e) { return e && e.date; }) : [];
  }
  function save(list) { return C.store.set(KEY, list.slice(-MAX_ENTRIES)); }

  C.log = {
    all: all,

    add: function (entry) {
      var list = all();
      var e = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        date: entry.date || C.today(),
        minutes: Math.max(1, Math.min(600, Math.round(entry.minutes || 1))),
        focus: (entry.focus || []).slice(0, 8),
        kind: entry.kind || "manual",
        feel: entry.feel || "",
        note: String(entry.note || "").slice(0, 300)
      };
      list.push(e);
      return save(list) ? e : null;
    },

    remove: function (id) { save(all().filter(function (e) { return e.id !== id; })); },

    clear: function () { C.store.remove(KEY); },

    /* Minutes per day for the last n days (oldest first) */
    lastDays: function (n) {
      var byDay = {};
      all().forEach(function (e) { byDay[e.date] = (byDay[e.date] || 0) + e.minutes; });
      var out = [], d = new Date();
      d.setHours(12, 0, 0, 0);
      d.setDate(d.getDate() - (n - 1));
      for (var i = 0; i < n; i++) {
        var key = C.today(d);
        out.push({ date: key, day: d.getDay(), minutes: byDay[key] || 0 });
        d.setDate(d.getDate() + 1);
      }
      return out;
    },

    /* Days in a row with practice. Today counts if logged; if not,
       the streak from yesterday is still "alive". */
    streak: function () {
      var days = {};
      all().forEach(function (e) { days[e.date] = true; });
      var d = new Date(); d.setHours(12, 0, 0, 0);
      if (!days[C.today(d)]) d.setDate(d.getDate() - 1);
      var n = 0;
      while (days[C.today(d)]) { n++; d.setDate(d.getDate() - 1); }
      return n;
    },

    practicedToday: function () {
      var t = C.today();
      return all().some(function (e) { return e.date === t; });
    }
  };
})(window.Coach);

/* log.js — the Practice log page */
(function (C) {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var FEEL = { rough: "Rough", okay: "Okay", great: "Great" };
  var KIND = { session: "Guided session", quick: "Quick challenge", manual: "" };
  var showAll = false;

  function niceDate(iso) {
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    if (iso === C.today()) return "Today";
    var y = new Date(); y.setDate(y.getDate() - 1);
    if (iso === C.today(y)) return "Yesterday";
    return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  }

  function render() {
    var all = C.log.all();
    var days = C.log.lastDays(7);
    var weekTotal = days.reduce(function (s, d) { return s + d.minutes; }, 0);
    $("streak").textContent = C.log.streak();
    $("weekMin").textContent = weekTotal;
    $("sessions").textContent = all.length;

    // Week bars
    var max = Math.max(30, Math.max.apply(null, days.map(function (d) { return d.minutes; })));
    var w = $("week"); w.innerHTML = "";
    var today = C.today();
    days.forEach(function (d, i) {
      var col = document.createElement("div");
      col.className = "week-col" + (d.date === today ? " today" : "");
      var pct = d.minutes ? Math.max(4, (d.minutes / max) * 100) : 0;
      col.innerHTML =
        '<span class="week-min">' + (d.minutes || "") + "</span>" +
        '<span class="week-bar' + (d.minutes ? "" : " zero") + '" style="height:' + (d.minutes ? pct : 1.5) + "%;--d:" + i + '"></span>' +
        '<span class="week-day">' + DAYS[d.day] + "</span>";
      w.appendChild(col);
    });
    w.setAttribute("aria-label", "Minutes practiced per day: " +
      days.map(function (d) { return DAYS[d.day] + " " + d.minutes; }).join(", "));

    // Entries (newest first)
    var list = all.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : (a.id < b.id ? 1 : -1); });
    var shown = showAll ? list : list.slice(0, 20);
    var ul = $("entries"); ul.innerHTML = "";
    shown.forEach(function (e) {
      var li = document.createElement("li");
      li.className = "entry";
      li.innerHTML =
        '<div class="entry-top"><span class="entry-date">' + C.esc(niceDate(e.date)) + "</span>" +
        '<span class="entry-min">' + e.minutes + " min</span>" +
        (KIND[e.kind] ? '<span class="entry-feel">' + KIND[e.kind] + "</span>" : "") +
        (e.feel ? '<span class="entry-feel">· ' + FEEL[e.feel] + "</span>" : "") + "</div>" +
        '<button type="button" class="entry-del" data-id="' + C.esc(e.id) + '" aria-label="Delete this entry">Delete</button>' +
        (e.focus && e.focus.length ? '<div class="entry-focus">' + C.esc(e.focus.join(", ")) + "</div>" : "") +
        (e.note ? '<div class="entry-note">' + C.esc(e.note) + "</div>" : "");
      ul.appendChild(li);
    });
    $("empty").hidden = all.length > 0;
    $("showAll").hidden = showAll || list.length <= 20;
    $("export").hidden = $("clearAll").hidden = all.length === 0;
  }

  $("entries").addEventListener("click", function (ev) {
    var btn = ev.target.closest(".entry-del");
    if (!btn) return;
    if (confirm("Delete this entry?")) { C.log.remove(btn.dataset.id); render(); }
  });

  // Add form
  $("fDate").value = C.today();
  $("fDate").max = C.today();
  var feel = "";
  $("fFeel").querySelectorAll(".chip").forEach(function (b) {
    b.addEventListener("click", function () {
      feel = feel === b.dataset.feel ? "" : b.dataset.feel;
      $("fFeel").querySelectorAll(".chip").forEach(function (x) {
        x.setAttribute("aria-pressed", x.dataset.feel === feel ? "true" : "false");
      });
    });
  });
  $("entryForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var mins = parseInt($("fMin").value, 10);
    var date = $("fDate").value;
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) { C.toast("Pick a date."); return; }
    if (date > C.today()) { C.toast("That date is in the future."); return; }
    if (!mins || mins < 1) { C.toast("Add how many minutes."); return; }
    var focus = $("fFocus").value.trim();
    var ok = C.log.add({ date: date, minutes: mins, focus: focus ? [focus] : [], kind: "manual", feel: feel, note: $("fNote").value.trim() });
    if (!ok) { C.toast("This browser blocked saving (private mode?)."); return; }
    $("fFocus").value = ""; $("fNote").value = ""; feel = "";
    $("fFeel").querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
    C.toast("Added. Nice.");
    render();
  });

  $("showAll").addEventListener("click", function () { showAll = true; render(); });

  // Download as a plain text file (easy to read or keep)
  $("export").addEventListener("click", function () {
    var lines = ["My piano practice log", "Downloaded " + C.today(), ""];
    C.log.all().slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).forEach(function (e) {
      lines.push(e.date + " · " + e.minutes + " min" + (e.feel ? " · " + FEEL[e.feel] : "") +
        (e.focus.length ? " · " + e.focus.join(", ") : "") + (e.note ? "\n    " + e.note : ""));
    });
    var blob = new Blob([lines.join("\n")], { type: "text/plain" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "piano-practice-log-" + C.today() + ".txt";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });

  $("clearAll").addEventListener("click", function () {
    if (confirm("Erase your whole practice log from this device? This can't be undone.")) {
      C.log.clear(); render(); C.toast("Log cleared.");
    }
  });

  render();
})(window.Coach);

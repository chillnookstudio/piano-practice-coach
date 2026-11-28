/* theme.js — loaded in <head> so the saved theme (dark / light)
   is applied before the page draws. No flash of the wrong colors. */
(function () {
  try {
    var t = localStorage.getItem("ppc.theme");
    if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
  } catch (e) { /* private mode: just use dark */ }
})();

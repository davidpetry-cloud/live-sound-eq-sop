// Runs before first paint so the page never flashes the wrong theme.
// A saved choice wins; otherwise the page opens dark.
// The choice lives only in this browser's storage and is never sent anywhere.
(function () {
  var saved = null;
  try { saved = localStorage.getItem("eq-sop-theme"); } catch (e) {}
  var mode = saved === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-mode", mode);
})();

/* Keep the Gmeek theme button usable with the local color styles. */
(function () {
  "use strict";
  var key = "meek_theme";
  var root = document.documentElement;
  var system = window.matchMedia("(prefers-color-scheme: dark)");
  var preference;
  try { preference = localStorage.getItem(key); } catch (e) {}
  function effective() {
    return preference === "dark" || preference === "light"
      ? preference : (system.matches ? "dark" : "light");
  }
  function apply() {
    var mode = effective();
    root.setAttribute("data-color-mode", mode);
    var icon = document.getElementById("themeSwitch");
    if (icon) {
      icon.setAttribute("d", mode === "dark"
        ? "M8 1a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 8 1Zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm0 7a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 8 12ZM1 8a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5A.75.75 0 0 1 1 8Zm11 0a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5A.75.75 0 0 1 12 8ZM2.5 2.5a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 0 1-1.06 1.06L2.5 3.56a.75.75 0 0 1 0-1.06Zm8.88 8.88a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 0 1-1.06 1.06l-1.06-1.06a.75.75 0 0 1 0-1.06ZM2.5 12.44l1.06-1.06a.75.75 0 0 1 1.06 1.06l-1.06 1.06a.75.75 0 0 1-1.06-1.06Zm8.88-8.88 1.06-1.06a.75.75 0 0 1 1.06 1.06l-1.06 1.06a.75.75 0 0 1-1.06-1.06Z"
        : "M9.598 1.591a.75.75 0 0 1 .785-.175 7 7 0 1 0-8.967 8.967.75.75 0 0 1 .961-.96 5.5 5.5 0 0 0 7.046-7.046.75.75 0 0 1 .175-.786Z");
      icon.parentNode.style.color = "";
      icon.parentNode.title = mode === "dark" ? "切换到日间模式" : "切换到夜间模式";
      icon.parentNode.setAttribute("aria-label", icon.parentNode.title);
    }
  }
  window.modeSwitch = function () {
    preference = effective() === "dark" ? "light" : "dark";
    try { localStorage.setItem(key, preference); } catch (e) {}
    apply();
  };
  apply();
  system.addEventListener("change", function () { if (!preference || preference === "auto") apply(); });
  window.addEventListener("storage", function (event) {
    if (event.key === key) { preference = event.newValue; apply(); }
  });
})();

/* ==========================================
   BAHTHY - Theme Loader
========================================== */

(function () {
  "use strict";

  function initializeTheme() {
    if (!window.BAHTHY_THEME) {
      console.warn("BAHTHY Theme Manager is not loaded.");
      return;
    }

    const theme = window.BAHTHY_THEME.get();

    window.BAHTHY_THEME.apply(theme);

    document.documentElement.classList.add("bahthy-theme-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeTheme);
  } else {
    initializeTheme();
  }

  window.addEventListener("storage", function (event) {
    if (event.key === "bahthy_theme_settings") {
      initializeTheme();
    }
  });

})();

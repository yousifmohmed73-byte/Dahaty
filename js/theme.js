/* ==========================================
   BAHTHY - Central Theme Manager
========================================== */

(function () {
  "use strict";

  const DEFAULT_THEME = {
    mode: "dark",
    colors: {
      primary: "#7857FF",
      primaryHover: "#6040E8",
      secondary: "#00D4FF",
      accent: "#FF4D8D",
      background: "#090E1A",
      backgroundSecondary: "#11182B",
      surface: "#17152F",
      surfaceHover: "#242044",
      text: "#F3F5FC",
      textSecondary: "#A5ADC2",
      textMuted: "#7D879E",
      border: "rgba(255,255,255,.09)",
      borderStrong: "rgba(255,255,255,.16)"
    },
    layout: {
      cardRadius: "20px",
      buttonRadius: "12px",
      inputRadius: "12px",
      pageWidth: "1180px",
      sectionSpacing: "65px"
    },
    typography: {
      fontFamily: "'Cairo', sans-serif",
      fontSize: "16px",
      headingWeight: "900"
    },
    effects: {
      shadow: "0 15px 45px rgba(0,0,0,.22)",
      glow: "0 0 25px rgba(120,87,255,.20)",
      transitionSpeed: ".25s",
      animationEnabled: true
    }
  };

  const STORAGE_KEY = "bahthy_theme_settings";

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_THEME));
  }

  function loadTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) {
        return cloneDefault();
      }

      const parsed = JSON.parse(saved);

      return {
        ...cloneDefault(),
        ...parsed,
        colors: {
          ...DEFAULT_THEME.colors,
          ...(parsed.colors || {})
        },
        layout: {
          ...DEFAULT_THEME.layout,
          ...(parsed.layout || {})
        },
        typography: {
          ...DEFAULT_THEME.typography,
          ...(parsed.typography || {})
        },
        effects: {
          ...DEFAULT_THEME.effects,
          ...(parsed.effects || {})
        }
      };
    } catch (error) {
      console.error("BAHTHY theme loading error:", error);
      return cloneDefault();
    }
  }

  function applyTheme(theme) {
    const root = document.documentElement;

    const variables = {
      "--primary": theme.colors.primary,
      "--primary-hover": theme.colors.primaryHover,
      "--secondary": theme.colors.secondary,
      "--accent": theme.colors.accent,

      "--background": theme.colors.background,
      "--background-secondary": theme.colors.backgroundSecondary,
      "--surface": theme.colors.surface,
      "--surface-hover": theme.colors.surfaceHover,

      "--text": theme.colors.text,
      "--text-secondary": theme.colors.textSecondary,
      "--text-muted": theme.colors.textMuted,

      "--border": theme.colors.border,
      "--border-strong": theme.colors.borderStrong,

      "--card-radius": theme.layout.cardRadius,
      "--button-radius": theme.layout.buttonRadius,
      "--input-radius": theme.layout.inputRadius,
      "--page-width": theme.layout.pageWidth,
      "--section-spacing": theme.layout.sectionSpacing,

      "--font-family": theme.typography.fontFamily,
      "--font-size": theme.typography.fontSize,
      "--heading-weight": theme.typography.headingWeight,

      "--shadow": theme.effects.shadow,
      "--glow": theme.effects.glow,
      "--transition-speed": theme.effects.transitionSpeed
    };

    Object.entries(variables).forEach(([name, value]) => {
      root.style.setProperty(name, value);
    });

    root.setAttribute("data-theme", theme.mode);

    if (theme.mode === "light") {
      root.style.colorScheme = "light";
    } else {
      root.style.colorScheme = "dark";
    }

    root.dataset.animation = theme.effects.animationEnabled
      ? "enabled"
      : "disabled";
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
      applyTheme(theme);
      return true;
    } catch (error) {
      console.error("BAHTHY theme saving error:", error);
      return false;
    }
  }

  function resetTheme() {
    const theme = cloneDefault();
    saveTheme(theme);
    return theme;
  }

  const currentTheme = loadTheme();
  applyTheme(currentTheme);

  window.BAHTHY_THEME = {
    defaults: cloneDefault,
    get: loadTheme,
    apply: applyTheme,
    save: saveTheme,
    reset: resetTheme
  };

})();

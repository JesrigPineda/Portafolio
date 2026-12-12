"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import type { Language } from "@/data/site";

type Theme = "light" | "dark";
type ThemeOrigin = { x: number; y: number };

type ViewTransitionLike = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
};

type LanguageContextValue = {
  language: Language;
  theme: Theme;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  toggleTheme: (origin?: ThemeOrigin) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const languageStorageKey = "jesrig-language";
const themeStorageKey = "jesrig-theme";

function getStoredLanguage(): Language {
  if (typeof window === "undefined") {
    return "es";
  }

  const storedLanguage = window.localStorage.getItem(languageStorageKey);
  return storedLanguage === "en" || storedLanguage === "es" ? storedLanguage : "es";
}

function getStoredTheme(): Theme {
  if (typeof window === "undefined") {
    return "light";
  }

  const storedTheme = window.localStorage.getItem(themeStorageKey);

  if (storedTheme === "dark" || storedTheme === "light") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("es");
  const [theme, setTheme] = useState<Theme>("light");
  const [hasLoadedPreferences, setHasLoadedPreferences] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setLanguage(getStoredLanguage());
      setTheme(getStoredTheme());
      setHasLoadedPreferences(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!hasLoadedPreferences) {
      return;
    }

    document.documentElement.lang = language;
    window.localStorage.setItem(languageStorageKey, language);
  }, [hasLoadedPreferences, language]);

  useEffect(() => {
    if (!hasLoadedPreferences) {
      return;
    }

    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem(themeStorageKey, theme);
  }, [hasLoadedPreferences, theme]);

  const toggleTheme = useCallback(
    (origin?: ThemeOrigin) => {
      const nextTheme: Theme = theme === "light" ? "dark" : "light";

      const apply = () => {
        document.documentElement.classList.toggle("dark", nextTheme === "dark");
        document.documentElement.style.colorScheme = nextTheme;
        try {
          window.localStorage.setItem(themeStorageKey, nextTheme);
        } catch {
          // Ignore storage errors in restricted environments.
        }
        setTheme(nextTheme);
      };

      const doc = document as DocumentWithViewTransition;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!doc.startViewTransition || prefersReduced) {
        apply();
        return;
      }

      let x = origin?.x;
      let y = origin?.y;
      if (x === undefined || y === undefined) {
        const themeBtn = document.querySelector<HTMLElement>(".theme-button");
        if (themeBtn) {
          const rect = themeBtn.getBoundingClientRect();
          x = rect.left + rect.width / 2;
          y = rect.top + rect.height / 2;
        } else {
          x = window.innerWidth / 2;
          y = window.innerHeight / 2;
        }
      }

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      document.documentElement.dataset.themeTransition = "true";

      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          apply();
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 540,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {
          // Ignore if transition is skipped or interrupted.
        });

      transition.finished.finally(() => {
        delete document.documentElement.dataset.themeTransition;
      });
    },
    [theme],
  );

  const value = useMemo(
    () => ({
      language,
      theme,
      setLanguage,
      toggleLanguage: () => setLanguage((current) => (current === "es" ? "en" : "es")),
      toggleTheme,
    }),
    [language, theme, toggleTheme],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}

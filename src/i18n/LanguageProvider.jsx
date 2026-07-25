import { useCallback, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import {
  DEFAULT_LANGUAGE,
  LanguageContext,
  STORAGE_KEY,
} from "./LanguageContext";
import { LANGUAGES, LANGUAGE_META, translations } from "./translations";
import { contentAr } from "./contentAr";

// Per-language overrides for the content that lives in the data modules.
// English is the source of truth, so it needs no overlay.
const contentOverlays = { ar: contentAr };

const readStoredLanguage = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return LANGUAGES.includes(stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    // Private mode / disabled storage — fall back rather than crash the app.
    return DEFAULT_LANGUAGE;
  }
};

const readPath = (source, path) =>
  path
    .split(".")
    .reduce((value, key) => (value == null ? undefined : value[key]), source);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(readStoredLanguage);

  const dir = LANGUAGE_META[language].dir;

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = dir;
    // Lets the stylesheet target RTL without every rule needing :dir().
    root.classList.toggle("rtl", dir === "rtl");
  }, [language, dir]);

  const setLanguage = useCallback((next) => {
    if (!LANGUAGES.includes(next)) return;
    setLanguageState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Persisting is a nicety; the in-memory switch still works without it.
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((current) => {
      const next = current === "en" ? "ar" : "en";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore — see setLanguage.
      }
      return next;
    });
  }, []);

  const value = useMemo(() => {
    // Look up a UI string by dotted path, e.g. t("nav.about").
    // Falls back to English, then to the path itself, so a missing key is
    // visible in development but never renders "undefined" to a visitor.
    const t = (path, fallback) => {
      const localized = readPath(translations[language], path);
      if (typeof localized === "string") return localized;
      const english = readPath(translations[DEFAULT_LANGUAGE], path);
      if (typeof english === "string") return english;
      return fallback ?? path;
    };

    // Look up a translated field of a data-module entry, e.g.
    // tc("projects", project.id, "description", project.description).
    // `fallback` is the original English value, so untranslated entries keep
    // rendering their source text instead of disappearing.
    const tc = (group, key, field, fallback) => {
      const overlay = contentOverlays[language];
      const translated = overlay?.[group]?.[key]?.[field];
      return typeof translated === "string" ? translated : fallback;
    };

    return {
      language,
      dir,
      isRTL: dir === "rtl",
      meta: LANGUAGE_META[language],
      setLanguage,
      toggleLanguage,
      t,
      tc,
    };
  }, [language, dir, setLanguage, toggleLanguage]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

LanguageProvider.propTypes = {
  children: PropTypes.node,
};

export default LanguageProvider;

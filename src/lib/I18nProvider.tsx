"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { I18nextProvider } from "react-i18next";
import i18n, {
  DEFAULT_LANG,
  isValidLang,
  LANG_COOKIE_NAME,
  LANG_STORAGE_KEY,
  resources,
  SUPPORTED_LANGS,
  type Lang,
} from "@/lib/i18n/config";

export type { Lang };

export type Translations = (typeof resources)[Lang]["common"] &
  (typeof resources)[Lang]["dsa"];

interface I18nContextValue {
  lang: Lang;
  t: Translations;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function readPersistedLang(): Lang | null {
  if (typeof window === "undefined") return null;

  try {
    const cookieMatch = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${LANG_COOKIE_NAME}=`));
    const cookieVal = cookieMatch?.split("=")[1];
    if (isValidLang(cookieVal)) return cookieVal;

    const storageVal = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isValidLang(storageVal)) return storageVal;
  } catch {
    // Ignore storage/cookie access errors
  }

  return null;
}

function persistLang(nextLang: Lang) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    document.cookie = `${LANG_COOKIE_NAME}=${nextLang}; path=/; max-age=31536000; SameSite=Lax`;
    document.documentElement.lang = nextLang;
  } catch {
    // Ignore storage/cookie access errors
  }
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  // Always initialize with DEFAULT_LANG ("uz") so SSR and initial client render match.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  const setLang = useCallback((nextLang: Lang) => {
    setLangState(nextLang);
    void i18n.changeLanguage(nextLang);
    persistLang(nextLang);
  }, []);

  useEffect(() => {
    const saved = readPersistedLang();
    if (saved) {
      if (saved !== DEFAULT_LANG) {
        setLangState(saved);
      }
      void i18n.changeLanguage(saved);
      document.documentElement.lang = saved;
    } else {
      void i18n.changeLanguage(DEFAULT_LANG);
      document.documentElement.lang = DEFAULT_LANG;
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const nextIdx = (SUPPORTED_LANGS.indexOf(prev) + 1) % SUPPORTED_LANGS.length;
      const nextLang = SUPPORTED_LANGS[nextIdx];
      void i18n.changeLanguage(nextLang);
      persistLang(nextLang);
      return nextLang;
    });
  }, []);

  const t = useMemo<Translations>(
    () => ({
      ...resources[lang].common,
      ...resources[lang].dsa,
    }),
    [lang]
  );

  return (
    <I18nextProvider i18n={i18n}>
      <I18nContext.Provider value={{ lang, t, setLang, toggleLang }}>
        {children}
      </I18nContext.Provider>
    </I18nextProvider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}

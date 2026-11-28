import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import uzCommon from "@/locales/uz/common.json";
import uzDsa from "@/locales/uz/dsa.json";
import uzModules from "@/locales/uz/modules.json";

import ruCommon from "@/locales/ru/common.json";
import ruDsa from "@/locales/ru/dsa.json";
import ruModules from "@/locales/ru/modules.json";

import enCommon from "@/locales/en/common.json";
import enDsa from "@/locales/en/dsa.json";
import enModules from "@/locales/en/modules.json";

export const SUPPORTED_LANGS = ["uz", "ru", "en"] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];
export const DEFAULT_LANG: Lang = "uz";
export const LANG_COOKIE_NAME = "NEXT_LOCALE";
export const LANG_STORAGE_KEY = "algouz_lang";

export function isValidLang(value: string | null | undefined): value is Lang {
  return value === "uz" || value === "ru" || value === "en";
}

export const resources = {
  uz: {
    common: uzCommon,
    dsa: uzDsa,
    modules: uzModules,
  },
  ru: {
    common: ruCommon,
    dsa: ruDsa,
    modules: ruModules,
  },
  en: {
    common: enCommon,
    dsa: enDsa,
    modules: enModules,
  },
} as const;

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: DEFAULT_LANG,
    fallbackLng: DEFAULT_LANG,
    defaultNS: "common",
    ns: ["common", "dsa", "modules"],
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });
}

export default i18n;

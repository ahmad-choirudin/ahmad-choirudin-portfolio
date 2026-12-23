import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import id from "./locales/id.json";
import zh from "./locales/zh.json";
import ar from "./locales/ar.json";

export const LANGS = { en: "EN", id: "ID", zh: "中文", ar: "العربية" } as const;
export type Lang = keyof typeof LANGS;

const read = (): Lang => {
  try {
    const v = localStorage.getItem("lang");
    return v && v in LANGS ? (v as Lang) : "en";
  } catch { return "en"; }
};

export const lang = read();
i18next.use(initReactI18next).init({
  lng: lang,
  fallbackLng: "en",
  resources: { en: { translation: en }, id: { translation: id }, zh: { translation: zh }, ar: { translation: ar } },
  keySeparator: false,
  nsSeparator: false,
  initAsync: false,
  interpolation: { escapeValue: false },
});
export const t = (key: string): string => i18next.t(key);

if (typeof document !== "undefined") {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

export const setLang = (v: string) => {
  try { localStorage.setItem("lang", v); } catch { return; }
  location.reload();
};

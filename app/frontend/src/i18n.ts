import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import id from "./locales/id.json";
import zh from "./locales/zh.json";
import ar from "./locales/ar.json";

export const LANGS = { en: "EN", id: "ID", zh: "中文", ar: "العربية" } as const;
export type Lang = keyof typeof LANGS;

const isLang = (v: string | null): v is Lang => !!v && Object.hasOwn(LANGS, v);

// Urutan: ?lang= di URL, lalu pilihan tersimpan, lalu Inggris.
const read = (): Lang => {
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (isLang(q)) return q;
    const v = localStorage.getItem("lang");
    return isLang(v) ? v : "en";
  } catch { return "en"; }
};

export let lang = read();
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

const applyDocument = () => {
  if (typeof document === "undefined") return;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
};
applyDocument();

const listeners = new Set<() => void>();
export const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
};

// Ganti bahasa tanpa reload halaman.
export const setLang = (v: Lang) => {
  if (v === lang) return;
  lang = v;
  void i18next.changeLanguage(v);
  applyDocument();
  try { localStorage.setItem("lang", v); } catch { /* abaikan */ }
  const url = new URL(location.href);
  if (v === "en") url.searchParams.delete("lang");
  else url.searchParams.set("lang", v);
  history.replaceState(history.state, "", url);
  listeners.forEach((fn) => fn());
};

import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import id from "./locales/id.json";
import zh from "./locales/zh.json";
import ar from "./locales/ar.json";
import { localeOf, localePath, stripLang } from "./config/seo";

export const LANGS = { en: "EN", id: "ID", zh: "中文", ar: "العربية" } as const;
export type Lang = keyof typeof LANGS;

const isLang = (v: string | null): v is Lang => !!v && Object.hasOwn(LANGS, v);

// Urutan: awalan path (/id, /zh, /ar), ?lang= (tautan lama), lalu pilihan tersimpan, lalu Inggris.
const read = (): Lang => {
  try {
    const p = localeOf(location.pathname);
    if (p) return p;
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

// Samakan URL dengan bahasa aktif, mis. /work -> /id/work.
const syncUrl = () => {
  if (typeof location === "undefined") return;
  const url = new URL(location.href);
  url.pathname = localePath(lang, stripLang(url.pathname));
  url.searchParams.delete("lang");
  if (url.href !== location.href) history.replaceState(history.state, "", url);
};
syncUrl();

const listeners = new Set<() => void>();
export const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
};

// Back/Forward: samakan bahasa dengan awalan URL supaya basename router tetap cocok.
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    const v = localeOf(location.pathname) ?? "en";
    if (v === lang) return;
    lang = v;
    void i18next.changeLanguage(v);
    applyDocument();
    listeners.forEach((fn) => fn());
  });
}

// Ganti bahasa tanpa reload halaman.
export const setLang = (v: Lang) => {
  if (v === lang) return;
  lang = v;
  void i18next.changeLanguage(v);
  applyDocument();
  try { localStorage.setItem("lang", v); } catch { /* abaikan */ }
  syncUrl();
  listeners.forEach((fn) => fn());
};

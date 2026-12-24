import { useEffect } from "react";
import { usePath } from "@/router";
import { LOCALES, SITE_URL, localePath } from "@/config/seo";
import { lang, t } from "@/i18n";

const set = (selector: string, attr: string, value: string) =>
  document.head.querySelector(selector)?.setAttribute(attr, value);

// Mengatur judul, deskripsi, dan canonical sesuai halaman yang sedang dibuka (navigasi di browser).
// Untuk crawler, versi statis tiap route dibuat saat build oleh plugins/seo.ts dari data yang sama.
export function usePageMeta({ title, description }: { title: string; description: string }) {
  const path = usePath();
  useEffect(() => {
    const name = t(title);
    const text = t(description);
    const url = SITE_URL + localePath(lang, path);
    document.title = name;
    set('meta[name="description"]', "content", text);
    set('meta[property="og:title"]', "content", name);
    set('meta[property="og:description"]', "content", text);
    set('meta[property="og:url"]', "content", url);
    set('meta[name="twitter:title"]', "content", name);
    set('meta[name="twitter:description"]', "content", text);
    set('link[rel="canonical"]', "href", url);
    for (const l of [...LOCALES, "x-default"] as const) {
      set(`link[hreflang="${l}"]`, "href", SITE_URL + localePath(l === "x-default" ? "en" : l, path));
    }
  }, [title, description, path]);
}

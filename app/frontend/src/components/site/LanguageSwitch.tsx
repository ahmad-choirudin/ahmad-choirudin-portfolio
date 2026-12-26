import { useState } from "react";
import { lang, LANGS, setLang, type Lang } from "@/i18n";

const SHORT: Record<Lang, string> = { en: "EN", id: "ID", zh: "中", ar: "ع" };

export default function LanguageSwitch() {
  const [open, setOpen] = useState(false);
  return (
    <div role="group" aria-label="Language" data-open={open || undefined} className="lang-sw flex gap-0.5 rounded-full border border-line p-1">
      {(Object.keys(LANGS) as Lang[]).map((k) => (
        <button
          key={k}
          type="button"
          lang={k}
          aria-label={LANGS[k]}
          aria-pressed={lang === k}
          onClick={() => {
            if (!open && lang === k && matchMedia("(max-width: 1023px)").matches) return setOpen(true);
            setOpen(false);
            setLang(k);
          }}
          className={`h-8 min-w-8 rounded-full px-2 text-xs font-bold ${
            lang === k ? "bg-fg text-bg" : `text-muted ${open ? "" : "max-lg:hidden"}`
          }`}
        >
          {SHORT[k]}
        </button>
      ))}
    </div>
  );
}

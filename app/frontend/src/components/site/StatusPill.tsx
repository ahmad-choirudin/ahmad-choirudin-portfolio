import { useEffect, useState } from "react";
import { lang } from "@/i18n";

// Jam aktif (WIB): ubah dua angka ini sesuai kebiasaanmu.
const FROM = 9;
const TO = 21;

const TEXT = {
  en: { remote: "Open to remote", on: "Active hours", off: "Off hours" },
  id: { remote: "Terbuka untuk remote", on: "Jam aktif", off: "Di luar jam aktif" },
  zh: { remote: "可远程工作", on: "活跃时间", off: "非活跃时间" },
  ar: { remote: "متاح للعمل عن بُعد", on: "ساعات النشاط", off: "خارج ساعات النشاط" },
};

const jakarta = () =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date());

export default function StatusPill() {
  const [time, setTime] = useState(jakarta);
  useEffect(() => {
    const id = setInterval(() => setTime(jakarta()), 15000);
    return () => clearInterval(id);
  }, []);
  const hour = Number(time.slice(0, 2));
  const active = hour >= FROM && hour < TO;
  const s = TEXT[lang];

  return (
    <a href="/contact" className="inline-flex flex-wrap items-center justify-center gap-x-2 rounded-full border border-fg/25 bg-bg px-5 py-3 text-sm text-fg">
      <span className={`h-2.5 w-2.5 rounded-full ${active ? "bg-green-500 motion-safe:animate-pulse" : "bg-gray-500"}`} aria-hidden="true" />
      <span>{active ? s.on : s.off}</span>
      <span aria-hidden="true">·</span>
      <span>{s.remote}</span>
      <span aria-hidden="true">·</span>
      <bdi>{time} WIB</bdi>
    </a>
  );
}

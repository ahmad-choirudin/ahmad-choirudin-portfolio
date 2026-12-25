import { useEffect, useRef, useState, type ReactNode } from "react";
import Hero from "./Hero";
import NetworkBackground from "./NetworkBackground";
import FloatingOrb from "./FloatingOrb";
import "./curtain.css";

// Hero terbelah seperti tirai saat digulir; section lain diam di baliknya.
export default function Curtain({ children }: { children: ReactNode }) {
  const [motion] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rest = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current, s = stage.current, r = rest.current;
    if (!motion || !w || !s || !r) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const nav = document.querySelector("header")?.offsetHeight ?? 0;
      const h = s.offsetHeight;
      const top = Math.min(nav, innerHeight - h);
      const wy = w.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (top - wy) / h));
      w.style.setProperty("--h", `${h}px`);
      w.style.setProperty("--top", `${top}px`);
      w.style.setProperty("--p", String(p));
      s.style.visibility = p === 1 ? "hidden" : "";
      // Jendela di tengah: celah muncul di posisi ID card, lalu membesar sampai penuh.
      const e = p * p * (3 - 2 * p);
      const box = s.getBoundingClientRect();
      const card = s.querySelector(".tag-card")?.getBoundingClientRect();
      const sw = s.offsetWidth;
      const mid = s.querySelector(".tag-split")?.getBoundingClientRect(); // tidak ikut bergeser
      const cx = mid ? mid.left + mid.width / 2 - box.left : sw / 2;
      const top0 = card ? card.top - box.top : h * 0.4;
      const bottom0 = card ? card.bottom - box.top : h * 0.8;
      const l = cx * (1 - e), rt = cx + (sw - cx) * e, a = top0 * (1 - e), b = bottom0 + (h - bottom0) * e;
      // Separuh ID card mengikuti tepi jendela.
      w.style.setProperty("--gl", `${cx - l}px`);
      w.style.setProperty("--gr", `${rt - cx}px`);
      const k = Math.min(40, (rt - l) / 2, (b - a) / 2); // radius sudut jendela
      const hole = `M${l + k} ${a}H${rt - k}Q${rt} ${a} ${rt} ${a + k}V${b - k}Q${rt} ${b} ${rt - k} ${b}H${l + k}Q${l} ${b} ${l} ${b - k}V${a + k}Q${l} ${a} ${l + k} ${a}Z`;
      s.style.clipPath = p > 0 && p < 1 ? `path(evenodd, "M0 0H${sw}V${h}H0Z${hole}")` : "";
      // Tahan section di bawah header selama tirai membuka.
      r.style.transform = p === 1 ? "" : `translateY(${nav + (top - nav) * p - (wy + h)}px)`;
    };
    const schedule = () => {
      raf ||= requestAnimationFrame(update);
    };
    const ro = new ResizeObserver(schedule);
    ro.observe(s);
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, [motion]);

  if (!motion) {
    return (
      <>
        <div className="relative isolate">
          <NetworkBackground />
          <Hero />
        </div>
        {children}
      </>
    );
  }

  return (
    <>
      <div ref={wrap} className="curtain">
        <div ref={stage} className="curtain-stage">
          <div className="curtain-bg" aria-hidden="true"><NetworkBackground /></div>
          <FloatingOrb />
          <Hero />
        </div>
      </div>
      <div ref={rest} className="curtain-rest">{children}</div>
    </>
  );
}

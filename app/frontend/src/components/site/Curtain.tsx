import { useEffect, useRef, useState, type ReactNode } from "react";
import Hero from "./Hero";
import NetworkBackground from "./NetworkBackground";
import FloatingOrb from "./FloatingOrb";
import "./curtain.css";

export default function Curtain({ children }: { children: ReactNode }) {
  const [motion] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current, s = stage.current;
    if (!motion || !w || !s) return;
    s.querySelectorAll<HTMLElement>(".curtain-r a, .curtain-r button").forEach((el) => { el.tabIndex = -1; });

    let raf = 0;
    const update = () => {
      raf = 0;
      const nav = document.querySelector("header")?.offsetHeight ?? 0;
      const h = s.offsetHeight;
      const top = Math.min(nav, innerHeight - h);
      const p = Math.min(1, Math.max(0, (top - w.getBoundingClientRect().top) / h));
      const e = p * p * (3 - 2 * p);
      w.style.setProperty("--p", String(p));
      w.style.setProperty("--e", String(e));
      s.style.visibility = p === 1 ? "hidden" : "";

      // HP: kotak halaman berikutnya membesar dari kanan, setinggi batas bawah ID card.
      const W = s.offsetWidth;
      const card = s.querySelector(".curtain-l .tag-card")?.getBoundingClientRect();
      const b = card ? Math.min(h, card.bottom - s.getBoundingClientRect().top) : h * 0.75;
      const x = W * (1 - e);
      const y1 = b * (1 - e);
      const y2 = b + (h - b) * e;
      const k = Math.min(32, (W - x) / 2, (y2 - y1) / 2);
      s.style.clipPath = innerWidth < 900 && p > 0 && p < 1
        ? `path("M0 0H${W}V${y1}H${x + k}Q${x} ${y1} ${x} ${y1 + k}V${y2 - k}Q${x} ${y2} ${x + k} ${y2}H${W}V${h}H0Z")`
        : "";

      const root = w.parentElement;
      root?.style.setProperty("--h", `${h}px`);
      root?.style.setProperty("--top", `${top}px`);
      root?.style.setProperty("--nav", `${nav}px`);
    };
    const schedule = () => { raf ||= requestAnimationFrame(update); };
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
    <div>
      <div ref={wrap} className="curtain">
        <div ref={stage} className="curtain-stage">
          <div className="curtain-half curtain-l">
            <Hero />
          </div>
          <div className="curtain-half curtain-r" aria-hidden="true">
            <Hero />
          </div>
        </div>
      </div>
      <div className="curtain-rest">
        <FloatingOrb />
        {children}
      </div>
    </div>
  );
}

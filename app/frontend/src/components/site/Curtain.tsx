import { useEffect, useRef, useState, type ReactNode } from "react";
import Hero from "./Hero";
import NetworkBackground from "./NetworkBackground";
import FloatingOrb from "./FloatingOrb";
import "./curtain.css";

// Seluruh Hero terbelah dua dari atas sampai bawah saat digulir.
export default function Curtain({ children }: { children: ReactNode }) {
  const [motion] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rest = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current, s = stage.current, r = rest.current;
    if (!motion || !w || !s || !r) return;
    s.querySelectorAll<HTMLElement>(".curtain-r a, .curtain-r button").forEach((el) => { el.tabIndex = -1; });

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
      w.style.setProperty("--e", String(p * p * (3 - 2 * p)));
      s.style.visibility = p === 1 ? "hidden" : "";
      r.style.transform = p === 1 ? "" : `translateY(${nav + (top - nav) * p - (wy + h)}px)`;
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
    <>
      <div ref={wrap} className="curtain">
        <div ref={stage} className="curtain-stage">
          <FloatingOrb />
          <div className="curtain-half curtain-l">
            <div className="curtain-bg" aria-hidden="true"><NetworkBackground /></div>
            <Hero />
          </div>
          <div className="curtain-half curtain-r" aria-hidden="true">
            <div className="curtain-bg"><NetworkBackground /></div>
            <Hero />
          </div>
        </div>
      </div>
      <div ref={rest} className="curtain-rest">{children}</div>
    </>
  );
}

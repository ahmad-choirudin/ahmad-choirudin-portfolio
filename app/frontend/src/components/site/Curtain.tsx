import { useEffect, useRef, useState, type ReactNode } from "react";
import Hero from "./Hero";
import NetworkBackground from "./NetworkBackground";
import FloatingOrb from "./FloatingOrb";
import "./curtain.css";

// Saat digulir, hero menjauh ke belakang lalu tertutup section berikutnya dari bawah.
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
      w.style.setProperty("--h", `${h}px`);
      w.style.setProperty("--top", `${top}px`);
      // b = tepi atas section berikutnya, diukur dari atas hero.
      const b = Math.max(0, r.getBoundingClientRect().top - s.getBoundingClientRect().top);
      const p = Math.min(1, Math.max(0, 1 - b / h));
      w.style.setProperty("--p", String(p));
      s.style.visibility = p === 1 ? "hidden" : "";
      // Potong hero di tepi section, dengan lekukan supaya sudut atas section terlihat bulat.
      const sw = s.offsetWidth, k = Math.min(28, b);
      s.style.clipPath = p > 0 && p < 1 ? `path("M0 0H${sw}V${b + k}Q${sw} ${b} ${sw - k} ${b}H${k}Q0 ${b} 0 ${b + k}Z")` : "";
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
          <div className="hero-depth">
            <Hero />
          </div>
        </div>
      </div>
      <div ref={rest} className="curtain-rest">{children}</div>
    </>
  );
}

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
      // Kotak membesar dari pinggir kanan bagian bawah.
      const e = p * p * (3 - 2 * p), cy = innerHeight * 0.75 - s.getBoundingClientRect().top, half = e * Math.max(cy, h - cy);
      const sw = s.offsetWidth, x = sw * (1 - e), a = cy - half, b = cy + half, k = Math.min(56, half, sw - x);
      s.style.clipPath = p > 0 && p < 1 ? `path("M0 0H${sw}V${a}H${x + k}Q${x} ${a} ${x} ${a + k}V${b - k}Q${x} ${b} ${x + k} ${b}H${sw}V${h}H0Z")` : "";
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

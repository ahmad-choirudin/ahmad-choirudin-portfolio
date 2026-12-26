import { useEffect, useRef, useState, type ReactNode } from "react";
import Hero from "./Hero";
import NetworkBackground from "./NetworkBackground";
import FloatingOrb from "./FloatingOrb";
import "./curtain.css";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => n * n * (3 - 2 * n);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Transisi hero: kotak di belakang ID card membesar lalu memudar, membuka Selected Work.
export default function Curtain({ children }: { children: ReactNode }) {
  const [motion] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const portal = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current, s = stage.current, box = portal.current;
    if (!motion || !w || !s || !box) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const nav = document.querySelector("header")?.offsetHeight ?? 0;
      const h = s.offsetHeight;
      const top = Math.min(nav, innerHeight - h);
      const p = clamp((top - w.getBoundingClientRect().top) / h);

      s.style.visibility = p === 1 ? "hidden" : "";

      if (innerWidth >= 900) {
        // Desktop: kotak di belakang ID card membesar.
        s.style.clipPath = "";
        s.style.setProperty("--p", String(p));
        s.style.setProperty("--side", String(1 - clamp(p / 0.6)));
        s.style.setProperty("--card", String(1 - clamp((p - 0.15) / 0.4)));
        s.style.setProperty("--fade", String(1 - clamp((p - 0.45) / 0.45)));
        s.toggleAttribute("data-moving", p > 0);
        s.toggleAttribute("data-gone", p > 0.4);

        const column = s.querySelector(".wall-col:nth-child(3) .wall-window");
        if (column) {
          const from = column.getBoundingClientRect();
          const base = s.getBoundingClientRect();
          const t = ease(clamp((p - 0.05) / 0.7));
          box.style.left = `${mix(from.left - base.left, 0, t)}px`;
          box.style.top = `${mix(from.top - base.top, 0, t)}px`;
          box.style.width = `${mix(from.width, base.width, t)}px`;
          box.style.height = `${mix(from.height, base.height, t)}px`;
        }
      } else {
        // HP: transisi lama, halaman berikutnya membesar dari kanan.
        ["--p", "--side", "--card", "--fade"].forEach((v) => s.style.removeProperty(v));
        s.removeAttribute("data-moving");
        s.removeAttribute("data-gone");

        const e = ease(p);
        const W = s.offsetWidth;
        const card = s.querySelector(".tag-card")?.getBoundingClientRect();
        const bottom = card ? Math.min(h, card.bottom - s.getBoundingClientRect().top) : h * 0.75;
        const x = W * (1 - e);
        const y1 = bottom * (1 - e);
        const y2 = bottom + (h - bottom) * e;
        const k = Math.min(32, (W - x) / 2, (y2 - y1) / 2);
        s.style.clipPath = p > 0 && p < 1
          ? `path("M0 0H${W}V${y1}H${x + k}Q${x} ${y1} ${x} ${y1 + k}V${y2 - k}Q${x} ${y2} ${x + k} ${y2}H${W}V${h}H0Z")`
          : "";
      }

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
          <div className="curtain-backdrop" aria-hidden="true" />
          <div ref={portal} className="curtain-portal" aria-hidden="true" />
          <div className="curtain-hero">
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

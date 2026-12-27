import { useEffect, useRef, useState, type ReactNode } from "react";
import Hero from "./Hero";
import NetworkBackground from "./NetworkBackground";
import FloatingOrb from "./FloatingOrb";
import "./curtain.css";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => n * n * (3 - 2 * n);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Lubang membulat yang menjadi jendela ke Selected Work.
const roundRect = (
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) =>
  [
    `M${x + r} ${y}`,
    `H${x + w - r}`,
    `Q${x + w} ${y} ${x + w} ${y + r}`,
    `V${y + h - r}`,
    `Q${x + w} ${y + h} ${x + w - r} ${y + h}`,
    `H${x + r}`,
    `Q${x} ${y + h} ${x} ${y + h - r}`,
    `V${y + r}`,
    `Q${x} ${y} ${x + r} ${y}`,
    "Z",
  ].join("");

// Transisi hero: ruang di belakang folder jadi jendela, lalu membesar.
export default function Curtain({ children }: { children: ReactNode }) {
  const [motion] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const s = stage.current;
    const bg = backdrop.current;
    if (!motion || !w || !s || !bg) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const nav = document.querySelector("header")?.offsetHeight ?? 0;
      const h = s.offsetHeight;
      const top = Math.min(nav, innerHeight - h);
      const scrolled = top - w.getBoundingClientRect().top;
      const p = clamp(scrolled / h);
      const root = w.parentElement;
      const front = s.querySelector<HTMLElement>(".curtain-hero");

      s.style.visibility = p === 1 ? "hidden" : "";

      if (innerWidth >= 900) {
        // Gambar Selected Work mulai besar lalu mengecil.
        const q = clamp(scrolled / (h * 1.3));
        root?.style.setProperty("--zoom", String(mix(2, 1, ease(q))));
        s.style.clipPath = "";
        s.style.setProperty("--p", String(p));
        s.style.setProperty("--side", String(1 - clamp(p / 0.3)));
        s.style.setProperty("--card", String(1 - clamp(p / 0.2)));
        s.toggleAttribute("data-moving", p > 0);
        s.toggleAttribute("data-gone", p > 0.15);

        // Kolom tengah (tersembunyi) jadi titik awal jendela.
        const column = s.querySelector(
          ".wall-col:nth-child(2) .wall-window",
        );
        bg.style.clipPath = "";
        if (front) front.style.clipPath = "";
        root?.toggleAttribute("data-opening", p > 0 && p < 0.9);

        if (column && p > 0) {
          const from = column.getBoundingClientRect();
          const base = s.getBoundingClientRect();
          const t = ease(clamp((p - 0.08) / 0.67));
          const x = mix(from.left - base.left, 0, t);
          const y = mix(from.top - base.top, 0, t);
          const width = mix(from.width, base.width, t);
          const bottom = mix(from.bottom - base.top, base.height, t);
          const height = Math.max(0, bottom - y);
          const hole = roundRect(x, y, width, height, mix(14, 0, t));
          const outer = `M0 0H${base.width}V${base.height}H0Z`;
          const clip = `path(evenodd, "${outer} ${hole}")`;
          bg.style.clipPath = clip;
          // Jendela juga menutupi kolom, folder, dan judul.
          if (front) front.style.clipPath = clip;
        }
      } else {
        // HP: halaman berikutnya membesar dari kanan.
        ["--p", "--side", "--card"].forEach((v) =>
          s.style.removeProperty(v),
        );
        s.removeAttribute("data-moving");
        s.removeAttribute("data-gone");
        bg.style.clipPath = "";
        front?.style.removeProperty("clip-path");
        root?.removeAttribute("data-opening");
        root?.style.removeProperty("--zoom");

        const e = ease(p);
        const W = s.offsetWidth;
        const card = s.querySelector(".tag-card")?.getBoundingClientRect();
        const bottom = card
          ? Math.min(h, card.bottom - s.getBoundingClientRect().top)
          : h * 0.75;
        const x = W * (1 - e);
        const y1 = bottom * (1 - e);
        const y2 = bottom + (h - bottom) * e;
        const k = Math.min(32, (W - x) / 2, (y2 - y1) / 2);
        const shape = [
          `M0 0H${W}`,
          `V${y1}`,
          `H${x + k}`,
          `Q${x} ${y1} ${x} ${y1 + k}`,
          `V${y2 - k}`,
          `Q${x} ${y2} ${x + k} ${y2}`,
          `H${W}`,
          `V${h}`,
          "H0Z",
        ].join("");
        s.style.clipPath = p > 0 && p < 1 ? `path("${shape}")` : "";
      }

      root?.style.setProperty("--h", `${h}px`);
      root?.style.setProperty("--top", `${top}px`);
      root?.style.setProperty("--nav", `${nav}px`);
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
    <div>
      <div ref={wrap} className="curtain">
        <div ref={stage} className="curtain-stage">
          <div
            ref={backdrop}
            className="curtain-backdrop"
            aria-hidden="true"
          />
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

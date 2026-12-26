import { useEffect, useRef } from "react";
import { orbIcons } from "@/data/orbIcons";
import { COLORS } from "./OrbTech";
import "./floating.css";

// Logo melayang acak di belakang judul hero; saat di-scroll geraknya meluas seperti mencari.
export default function HeroLogos() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const items = Array.from(box.children) as HTMLElement[];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = false;

    const update = (time: number) => {
      raf = 0;
      const w = box.clientWidth;
      const h = box.clientHeight;
      const search = Math.min(1, scrollY / (innerHeight * 0.5));

      items.forEach((el, i) => {
        const t = time * 0.00025 * (1 + (i % 4) * 0.2) + scrollY * 0.006;
        const x = w * (0.5 + (0.4 + search * 0.08) * Math.sin(t * (1 + (i % 3) * 0.2) + i * 2.4));
        const y = h * (0.5 + (0.38 + search * 0.08) * Math.cos(t * 0.8 + i * 1.7));
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(.75)`;
        el.style.opacity = String(0.35 * (1 - search * 0.6));
      });

      if (visible && !still && !document.hidden) raf = requestAnimationFrame(update);
    };

    const start = () => { raf ||= requestAnimationFrame(update); };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(box);
    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return (
    <div ref={ref} className="hero-logos" aria-hidden="true">
      {orbIcons.map((icon) => (
        <span key={icon.name} className="orb-tech__item" style={{ color: COLORS[icon.name] }}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d={icon.path} />
          </svg>
        </span>
      ))}
    </div>
  );
}

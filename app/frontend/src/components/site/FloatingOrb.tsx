import { useEffect, useRef } from "react";
import Orb from "./Orb";
import OrbTech from "./OrbTech";
import "./floating.css";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export default function FloatingOrb() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const tag = document.querySelector<HTMLElement>(".hero-tag");
      const drop = tag?.querySelector<HTMLElement>(".tag-drop");
      const card = tag?.querySelector<HTMLElement>(".tag-card");
      if (!tag || !drop || !card) return;

      const y = scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const t = clamp(y / (innerHeight * 0.7));
      const p = t * t * (3 - 2 * t);

      const box = tag.getBoundingClientRect();
      const bigSize = Math.min(Math.max(card.offsetWidth * 2.1, 320), innerWidth * 1.25, 800);
      const bigX = box.left + box.width / 2;
      const bigY = box.top + parseFloat(getComputedStyle(drop).paddingTop) + card.offsetHeight / 2;

      const smallSize = innerWidth >= 900 ? 192 : 128;
      const travel = innerWidth - smallSize - 16;
      const smallX = 8 + travel * ((w) => (innerWidth >= 900 ? w : w + (1 - w) * clamp(1 + (y - max) / (innerHeight * 0.6))))(0.5 + 0.5 * Math.cos(y / 600)) + smallSize / 2;
      const smallY = innerHeight * (0.1 + 0.4 * clamp(y / innerHeight) + 0.3 * clamp(y / max)) + smallSize / 2;

      const mix = (a: number, b: number) => a + (b - a) * p;
      const size = mix(bigSize, smallSize);
      el.style.width = `${size}px`;
      el.style.transform = `translate3d(${mix(bigX, smallX) - size / 2}px, ${mix(bigY, smallY) - size / 2}px, 0)`;
      el.style.zIndex = t < 0.9 ? "5" : "20";

      const globe = el.querySelector<HTMLElement>(".floating-orb__canvas");
      if (globe) globe.style.opacity = t < 0.9 ? "0" : "";

      const wall = document.querySelector<HTMLElement>(".hp-wall");
      const opened = Number(document.querySelector<HTMLElement>(".curtain")?.style.getPropertyValue("--p") || 0) > 0.5;
      el.style.opacity = wall && opened && wall.getBoundingClientRect().bottom > innerHeight * 0.5 ? "0" : "1";
    };

    const schedule = () => {
      raf ||= requestAnimationFrame(update);
    };
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={ref} className="floating-orb" aria-hidden="true">
      <Orb className="floating-orb__canvas" />
      <OrbTech />
    </div>
  );
}

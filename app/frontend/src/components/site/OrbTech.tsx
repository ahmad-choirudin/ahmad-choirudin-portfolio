import { useEffect, useRef } from "react";
import { orbIcons } from "@/data/orbIcons";

export const COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  React: "#61DAFB",
  "Tailwind CSS": "#06B6D4",
  "Node.js": "#5FA04E",
  Laravel: "#FF2D20",
  PHP: "#777BB4",
  Python: "#3776AB",
  PostgreSQL: "#4169E1",
  MySQL: "#4479A1",
  Docker: "#2496ED",
  "Google Gemini": "#8E75B2",
  n8n: "#EA4B71",
};

export default function OrbTech() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;

    if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const items = Array.from(box.children) as HTMLElement[];

    let raf = 0;
    let visible = false;

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const update = (time: number) => {
      raf = 0;

      if (!visible || document.visibilityState !== "visible") {
        return;
      }

      const s = Math.min(1, scrollY / (innerHeight * 0.7));

      box.style.visibility = s >= 1 ? "hidden" : "visible";

      if (s >= 1) return;

      const size = box.clientWidth;
      const base = Math.min(1, Math.max(0.6, size / 600));
      const count = Math.ceil(items.length / 2);

      items.forEach((el, i) => {
        const ring = i % 2;
        const tilt = ring ? 0.6 : -0.45;

        const a =
          (Math.floor(i / 2) / count) * Math.PI * 2 +
          time * (ring ? -0.00022 : 0.0003) +
          scrollY * 0.002;

        const x = Math.cos(a) * 0.43;
        const y = Math.sin(a) * 0.17;
        const z = Math.sin(a);

        const spread = 1 + s * (1.2 + (i % 3) * 0.7);

        const px =
          (x * Math.cos(tilt) - y * Math.sin(tilt)) *
          size *
          spread;

        const py =
          (x * Math.sin(tilt) + y * Math.cos(tilt)) *
          size *
          spread;

        el.style.transform =
          `translate(-50%, -50%) translate(${px}px, ${py}px) scale(${base * (1 + z * 0.18)})`;

        el.style.opacity = String((z > 0 ? 1 : 0.75) * (1 - s));
        el.style.zIndex = z > 0 ? "2" : "0";
      });

      if (s < 1) {
        raf = requestAnimationFrame(update);
      }
    };

    const start = () => {
      if (!visible || document.visibilityState !== "visible" || raf) {
        return;
      }

      raf = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;

      if (visible) {
        start();
      } else {
        stop();
      }
    });

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        start();
      } else {
        stop();
      }
    };

    const onScroll = () => {
      start();
    };

    observer.observe(box);

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      stop();
      observer.disconnect();

      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="orb-tech">
      {orbIcons.map((icon) => (
        <span
          key={icon.name}
          className="orb-tech__item"
          style={{ color: COLORS[icon.name] }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d={icon.path} />
          </svg>
        </span>
      ))}
    </div>
  );
}

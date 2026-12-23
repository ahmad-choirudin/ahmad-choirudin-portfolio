import { useEffect, useRef } from "react";

const COUNT = 420;
const points = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / COUNT;
  const r = Math.sqrt(1 - y * y);
  const a = i * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(a) * r, y, Math.sin(a) * r] as const;
});

export default function Orb({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let size = 0;
    let color = "";
    let raf = 0;
    let last = 0;

    const draw = (t: number) => {
      last = t;
      const c = size / 2;
      const R = size * 0.34;
      const spin = t * 0.00025 + window.scrollY * 0.002;
      ctx.clearRect(0, 0, size, size);

      const light = document.documentElement.dataset.theme === "light";
      const ball = (x: number, y: number, r: number, mid: string, edge: string) => {
        const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r);
        g.addColorStop(0, "#ffffff");
        g.addColorStop(0.35, mid);
        g.addColorStop(1, edge);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      };

      const orbit = (front: boolean) => {
        [-0.45, 0.6].forEach((tilt, i) => {
          ctx.strokeStyle = `rgb(${color} / ${front ? 0.7 : 0.25})`;
          ctx.lineWidth = size * (front ? 0.006 : 0.003);
          ctx.beginPath();
          ctx.ellipse(c, c, R * 1.38, R * 0.42, tilt, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
          ctx.stroke();

          const a = spin * (i ? -2.2 : 1.8) + i * 2;
          if (Math.sin(a) >= 0 !== front) return;
          const ex = Math.cos(a) * R * 1.38;
          const ey = Math.sin(a) * R * 0.42;
          ball(
            c + ex * Math.cos(tilt) - ey * Math.sin(tilt),
            c + ex * Math.sin(tilt) + ey * Math.cos(tilt),
            size * 0.028 * (1 + Math.sin(a) * 0.3),
            light ? "#777777" : "#bbbbbb",
            "#222222",
          );
        });
      };

      orbit(false);
      ball(c, c, R, light ? "#8a8a8a" : "#5c5c5c", light ? "#1c1c1c" : "#0c0c0c");

      for (const [x, y, z] of points) {
        const rx = x * Math.cos(spin) + z * Math.sin(spin);
        const rz = z * Math.cos(spin) - x * Math.sin(spin);
        if (rz <= 0) continue;
        ctx.fillStyle = `rgb(255 255 255 / ${0.1 + rz * 0.6})`;
        ctx.beginPath();
        ctx.arc(c + rx * R, c + y * R, size * 0.002 + rz * size * 0.003, 0, Math.PI * 2);
        ctx.fill();
      }

      orbit(true);
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const stop = () => cancelAnimationFrame(raf);
    const start = () => {
      stop();
      if (still) draw(0);
      else raf = requestAnimationFrame(loop);
    };

    const readColor = () => {
      color = getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim();
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(last);
    };

    readColor();
    resize();

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    const ro = new ResizeObserver(resize);
    const mo = new MutationObserver(() => {
      readColor();
      draw(last);
    });
    io.observe(canvas);
    ro.observe(canvas);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={`aspect-square ${className}`} aria-hidden="true" />;
}

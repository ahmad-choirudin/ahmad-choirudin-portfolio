import { useEffect, useRef } from "react";

// [jari-jari orbit (bagian dari radius terluar), ukuran planet, kecepatan, sudut awal]
const PLANETS = [
  [0.14, 2, 0.5, 0.4], [0.22, 3, 0.37, 2.1], [0.32, 3.4, 0.3, 4.0], [0.43, 2.6, 0.24, 5.3],
  [0.58, 7, 0.13, 1.2], [0.73, 6, 0.1, 3.3], [0.87, 4.5, 0.07, 0.1], [1, 4.2, 0.055, 2.7],
];

export default function NetworkBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let raf = 0;

    const draw = (t: number) => {
      const color = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#f4f4f4";
      const cx = width * 0.7;
      const cy = height * 0.35;
      const max = Math.max(width * 0.75, 340);

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = ctx.strokeStyle = color;

      const circle = (x: number, y: number, r: number, alpha: number) => {
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      };

      [34, 22].forEach((r) => circle(cx, cy, r, 0.08));
      circle(cx, cy, 12, 0.9);

      PLANETS.forEach(([orbit, size, speed, start], i) => {
        const rx = orbit * max;
        const ry = rx * 0.42;
        ctx.globalAlpha = 0.18;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, -0.25, 0, Math.PI * 2);
        ctx.stroke();

        const a = start + t * speed * 0.0004;
        const px = Math.cos(a) * rx;
        const py = Math.sin(a) * ry;
        const x = cx + px * Math.cos(-0.25) - py * Math.sin(-0.25);
        const y = cy + px * Math.sin(-0.25) + py * Math.cos(-0.25);
        circle(x, y, size, 0.7);

        if (i === 5) {
          ctx.globalAlpha = 0.5;
          ctx.beginPath();
          ctx.ellipse(x, y, size * 2, size * 0.6, -0.4, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !still) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    const mo = new MutationObserver(() => draw(0));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-60" />
  );
}

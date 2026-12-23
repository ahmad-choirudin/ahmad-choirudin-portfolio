import { useEffect, useRef } from "react";

// Bola titik 3D dengan cincin orbit. Canvas 2D biasa, tanpa library.
// Warna mengikuti --accent-rgb (tema gelap & terang), berhenti saat di luar layar.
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

    const draw = (t: number) => {
      const c = size / 2;
      const R = size * 0.34;
      const spin = t * 0.00025 + window.scrollY * 0.002;
      ctx.clearRect(0, 0, size, size);

      const glow = ctx.createRadialGradient(c - R * 0.35, c - R * 0.35, 0, c, c, R);
      glow.addColorStop(0, `rgb(${color} / .2)`);
      glow.addColorStop(1, `rgb(${color} / .04)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(c, c, R, 0, Math.PI * 2);
      ctx.fill();

      for (const [x, y, z] of points) {
        const rx = x * Math.cos(spin) + z * Math.sin(spin);
        const rz = z * Math.cos(spin) - x * Math.sin(spin);
        const depth = (rz + 1) / 2;
        ctx.fillStyle = `rgb(${color} / ${0.12 + depth * 0.75})`;
        ctx.beginPath();
        ctx.arc(c + rx * R, c + y * R, 0.5 + depth * 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      [-0.45, 0.6].forEach((tilt, i) => {
        ctx.strokeStyle = `rgb(${color} / .28)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(c, c, R * 1.38, R * 0.42, tilt, 0, Math.PI * 2);
        ctx.stroke();

        const a = spin * (i ? -2.2 : 1.8) + i * 2;
        const ex = Math.cos(a) * R * 1.38;
        const ey = Math.sin(a) * R * 0.42;
        ctx.fillStyle = `rgb(${color})`;
        ctx.beginPath();
        ctx.arc(c + ex * Math.cos(tilt) - ey * Math.sin(tilt), c + ex * Math.sin(tilt) + ey * Math.cos(tilt), 3.5, 0, Math.PI * 2);
        ctx.fill();
      });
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
      draw(0);
    };

    readColor();
    resize();

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    const ro = new ResizeObserver(resize);
    const mo = new MutationObserver(() => {
      readColor();
      draw(0);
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

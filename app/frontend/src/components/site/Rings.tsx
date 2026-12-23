import { useEffect, useRef } from "react";

// Dua cincin 3D yang saling mengait, digambar dengan titik di canvas 2D.
type P = [number, number, number];
const torus = (second: boolean): P[] => {
  const out: P[] = [];
  for (let i = 0; i < 110; i++) {
    const u = (i / 110) * Math.PI * 2;
    for (let j = 0; j < 14; j++) {
      const v = (j / 14) * Math.PI * 2;
      const r = 1 + 0.17 * Math.cos(v);
      const a = r * Math.cos(u);
      const b = r * Math.sin(u);
      const c = 0.17 * Math.sin(v);
      out.push(second ? [c, b + 0.5, a] : [a, b - 0.5, c]);
    }
  }
  return out;
};
const points = [...torus(false), ...torus(true)];

export default function Rings({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let size = 0;
    let raf = 0;

    const draw = (t: number) => {
      const color = getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim();
      const spin = 0.7 + t * 0.0004 + window.scrollY * 0.002;
      const cos = Math.cos(spin);
      const sin = Math.sin(spin);
      ctx.clearRect(0, 0, size, size);
      points
        .map(([x, y, z]) => [x * cos + z * sin, y, z * cos - x * sin] as P)
        .sort((a, b) => a[2] - b[2])
        .forEach(([x, y, z]) => {
          const k = 4 / (4 - z);
          const depth = (z + 1.2) / 2.4;
          ctx.fillStyle = `rgb(${color} / ${0.15 + depth * 0.8})`;
          ctx.beginPath();
          ctx.arc(size / 2 + x * k * size * 0.26, size / 2 + y * k * size * 0.26, 0.6 + depth * 1.6, 0, Math.PI * 2);
          ctx.fill();
        });
    };
    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };
    resize();
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !still) raf = requestAnimationFrame(loop);
    });
    const ro = new ResizeObserver(resize);
    io.observe(canvas);
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={`aspect-square ${className}`} aria-hidden="true" />;
}

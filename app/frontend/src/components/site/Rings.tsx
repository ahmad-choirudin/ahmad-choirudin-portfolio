import { useEffect, useRef } from "react";

type P = [number, number, number];

const COUNT = 6;
const HALF = 0.2;

const corners: P[] = Array.from({ length: 8 }, (_, i) => [
  i & 1 ? HALF : -HALF,
  i & 2 ? HALF : -HALF,
  i & 4 ? HALF : -HALF,
]);
const faces = [
  [0, 1, 3, 2],
  [4, 5, 7, 6],
  [0, 1, 5, 4],
  [2, 3, 7, 6],
  [0, 2, 6, 4],
  [1, 3, 7, 5],
];

const turnY = ([x, y, z]: P, a: number): P => [x * Math.cos(a) + z * Math.sin(a), y, z * Math.cos(a) - x * Math.sin(a)];
const turnX = ([x, y, z]: P, a: number): P => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];

export default function Rings({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let size = 0;
    let raf = 0;
    let time = 0;
    let dragX = 0;
    let dragY = 0;
    let last: { x: number; y: number } | null = null;

    const draw = () => {
      const color = getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim();
      const spin = 0.4 + time * 0.00035 + window.scrollY * 0.001 + dragX;
      const tilt = -0.5 + dragY;
      const project = (p: P) => {
        const [x, y, z] = turnX(turnY(p, spin), tilt);
        const k = 4 / (4 - z);
        return { x: size / 2 + x * k * size * 0.31, y: size / 2 + y * k * size * 0.31, z };
      };
      const alpha = (z: number) => 0.25 + Math.min(1, Math.max(0, (z + 1.2) / 2.4)) * 0.7;
      const line = (from: { x: number; y: number }, to: { x: number; y: number }) => {
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
      };

      const centers = Array.from({ length: COUNT }, (_, i): P => {
        const a = (i / COUNT) * Math.PI * 2;
        return [Math.cos(a), 0, Math.sin(a)];
      });

      const items = centers.flatMap((center, i) => {
        const own = time * 0.0006 + i;
        const verts = corners.map((v) => {
          const [x, y, z] = turnX(turnY(v, own), 0.35);
          return project([center[0] + x, center[1] + y, center[2] + z]);
        });
        const next = centers[(i + 1) % COUNT];
        const between = (f: number): P => [
          center[0] + (next[0] - center[0]) * f,
          0,
          center[2] + (next[2] - center[2]) * f,
        ];
        const from = project(between(0.3));
        const to = project(between(0.7));
        const packet = project(between(0.3 + ((time * 0.0005 + i * 0.17) % 1) * 0.4));

        const cube = faces.map((face) => {
          const pts = face.map((n) => verts[n]);
          const z = pts.reduce((sum, p) => sum + p.z, 0) / 4;
          return {
            z,
            paint: () => {
              ctx.beginPath();
              pts.forEach((p, n) => (n ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
              ctx.closePath();
              ctx.fillStyle = `rgb(${color} / ${alpha(z) * 0.1})`;
              ctx.fill();
              ctx.strokeStyle = `rgb(${color} / ${alpha(z)})`;
              ctx.lineWidth = 1.2;
              ctx.stroke();
            },
          };
        });

        const link = {
          z: (from.z + to.z) / 2,
          paint: () => {
            ctx.strokeStyle = `rgb(${color} / ${alpha((from.z + to.z) / 2) * 0.7})`;
            ctx.lineWidth = 1;
            line(from, to);
            ctx.fillStyle = `rgb(${color} / ${alpha(packet.z)})`;
            ctx.beginPath();
            ctx.arc(packet.x, packet.y, size * 0.008, 0, Math.PI * 2);
            ctx.fill();
          },
        };

        return [...cube, link];
      });

      ctx.clearRect(0, 0, size, size);
      items.sort((a, b) => a.z - b.z).forEach((item) => item.paint());
    };

    const loop = (t: number) => {
      time = t;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const down = (e: PointerEvent) => {
      last = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!last) return;
      dragX += (e.clientX - last.x) * 0.01;
      dragY = Math.max(-0.8, Math.min(1.2, dragY - (e.clientY - last.y) * 0.01));
      last = { x: e.clientX, y: e.clientY };
      draw();
    };
    const up = () => {
      last = null;
    };

    resize();
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !still) raf = requestAnimationFrame(loop);
    });
    const ro = new ResizeObserver(resize);
    const mo = new MutationObserver(draw);
    io.observe(canvas);
    ro.observe(canvas);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, []);

  return <canvas ref={ref} className={`aspect-square touch-pan-y cursor-grab ${className}`} aria-hidden="true" />;
}

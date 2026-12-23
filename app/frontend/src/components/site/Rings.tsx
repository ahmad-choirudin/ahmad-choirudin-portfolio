import { useEffect, useRef } from "react";

type P = [number, number, number];

const PHI = (1 + Math.sqrt(5)) / 2;
const scale = 1 / Math.hypot(1, PHI);
const nodes: P[] = [-1, 1].flatMap((a) =>
  [-PHI, PHI].flatMap((b): P[] => [
    [0, a * scale, b * scale],
    [a * scale, b * scale, 0],
    [b * scale, 0, a * scale],
  ])
);
nodes.push([0, 0, 0]);
const CENTER = nodes.length - 1;

const edges: [number, number][] = [];
const edgeLength = 2 * scale;
for (let i = 0; i < CENTER; i++) {
  for (let j = i + 1; j < CENTER; j++) {
    const d = Math.hypot(...nodes[i].map((v, k) => v - nodes[j][k]));
    if (Math.abs(d - edgeLength) < 0.01) edges.push([i, j]);
  }
  if (i % 2 === 0) edges.push([i, CENTER]);
}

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
      const light = document.documentElement.dataset.theme === "light";
      const spin = 0.6 + time * 0.0004 + window.scrollY * 0.001 + dragX;
      const tilt = -0.4 + dragY;
      const points = nodes.map(([x, y, z]) => {
        const rx = x * Math.cos(spin) + z * Math.sin(spin);
        const rz = z * Math.cos(spin) - x * Math.sin(spin);
        const ry = y * Math.cos(tilt) - rz * Math.sin(tilt);
        const depth = y * Math.sin(tilt) + rz * Math.cos(tilt);
        const k = 4 / (4 - depth);
        return { x: size / 2 + rx * k * size * 0.32, y: size / 2 + ry * k * size * 0.32, z: depth, k };
      });

      const items = [
        ...edges.map(([a, b]) => ({
          z: (points[a].z + points[b].z) / 2,
          paint: () => {
            const shade = Math.round(90 + ((points[a].z + points[b].z) / 2 + 1) * 60);
            const width = size * 0.012 * ((points[a].k + points[b].k) / 2);
            ctx.lineCap = "round";
            [
              [width, shade - 40],
              [width * 0.4, shade + 50],
            ].forEach(([w, c]) => {
              ctx.strokeStyle = `rgb(${c} ${c} ${c})`;
              ctx.lineWidth = w;
              ctx.beginPath();
              ctx.moveTo(points[a].x, points[a].y);
              ctx.lineTo(points[b].x, points[b].y);
              ctx.stroke();
            });
          },
        })),
        ...points.map((p, i) => ({
          z: p.z,
          paint: () => {
            const r = size * (i === CENTER ? 0.11 : 0.048) * p.k;
            const g = ctx.createRadialGradient(p.x - r * 0.35, p.y - r * 0.4, r * 0.05, p.x, p.y, r);
            g.addColorStop(0, "#ffffff");
            g.addColorStop(0.45, light ? "#777777" : "#b4b4b4");
            g.addColorStop(1, "#202020");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
            ctx.fill();
          },
        })),
      ];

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
      dragY = Math.max(-1.2, Math.min(1.2, dragY - (e.clientY - last.y) * 0.01));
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

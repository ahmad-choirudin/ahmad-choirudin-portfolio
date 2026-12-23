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

      const glow = ctx.createRadialGradient(c - R * 0.35, c - R * 0.35, 0, c, c, R);
      glow.addColorStop(0, `rgb(${color} / .2)`);
      glow.addColorStop(1, `rgb(${color} / .04)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(c, c, R, 0, Math.PI * 2);
      ctx.fill();

      const project = (x: number, y: number, z: number) => {
        const k = 3.2 / (3.2 - z);
        return { x: c + x * R * k, y: c + y * R * k, z, k };
      };
      const cosT = Math.cos(0.45);
      const sinT = Math.sin(0.45);
      const dots = points.map(([x, y, z]) => {
        const rx = x * Math.cos(spin) + z * Math.sin(spin);
        const rz = z * Math.cos(spin) - x * Math.sin(spin);
        return project(rx, y * cosT - rz * sinT, y * sinT + rz * cosT);
      });

      const rings = [-0.45, 0.6].map((tilt, i) => {
        const at = (a: number) => {
          const x = Math.cos(a) * 1.3;
          const y = Math.sin(a) * 0.45;
          const z = Math.sin(a) * 1.22;
          return project(x * Math.cos(tilt) - y * Math.sin(tilt), x * Math.sin(tilt) + y * Math.cos(tilt), z);
        };
        return {
          line: Array.from({ length: 73 }, (_, n) => at((n / 72) * Math.PI * 2)),
          moon: at(spin * (i ? -2.2 : 1.8) + i * 2),
        };
      });

      const drawRings = (front: boolean) => {
        rings.forEach(({ line, moon }) => {
          ctx.strokeStyle = `rgb(${color} / ${front ? 0.55 : 0.18})`;
          ctx.lineWidth = front ? 1.6 : 0.8;
          ctx.beginPath();
          for (let n = 1; n < line.length; n++) {
            if ((line[n - 1].z + line[n].z >= 0) !== front) continue;
            ctx.moveTo(line[n - 1].x, line[n - 1].y);
            ctx.lineTo(line[n].x, line[n].y);
          }
          ctx.stroke();

          if ((moon.z >= 0) !== front) return;
          ctx.fillStyle = `rgb(${color} / ${front ? 1 : 0.4})`;
          ctx.beginPath();
          ctx.arc(moon.x, moon.y, size * 0.014 * moon.k * moon.k, 0, Math.PI * 2);
          ctx.fill();
        });
      };

      drawRings(false);
      dots.sort((p, q) => p.z - q.z).forEach((p) => {
        const depth = Math.min(1, Math.max(0, (p.z + 1) / 2));
        ctx.fillStyle = `rgb(${color} / ${0.08 + depth * depth * 0.9})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size * 0.0035 * p.k * p.k * (0.4 + depth), 0, Math.PI * 2);
        ctx.fill();
      });
      drawRings(true);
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

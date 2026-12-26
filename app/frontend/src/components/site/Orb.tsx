import { useEffect, useRef } from "react";

const LAND = [
  "-168,66 -156,71 -128,70 -95,72 -80,73 -62,60 -55,52 -66,44 -76,38 -81,31 -80,25 -84,30 -97,27 -97,20 -87,21 -88,16 -83,9 -78,8 -85,11 -95,16 -106,23 -114,31 -124,40 -124,48 -135,58 -152,60 -165,55",
  "-55,60 -43,60 -20,70 -18,80 -35,83 -60,81 -72,78 -55,70",
  "-78,8 -62,11 -50,0 -35,-6 -39,-15 -48,-26 -58,-38 -65,-45 -68,-55 -75,-50 -72,-30 -70,-18 -81,-5",
  "-17,15 -17,28 -6,36 10,37 20,32 32,31 43,12 51,12 40,-3 40,-15 33,-27 20,-35 15,-27 12,-15 9,-1 9,5 -8,4",
  "44,-16 50,-13 48,-25 44,-24",
  "-10,36 -9,44 -2,43 -5,48 8,54 8,57 5,61 15,69 28,71 45,68 70,73 105,77 140,73 180,69 180,65 160,60 162,54 156,51 155,59 140,54 140,48 128,38 126,34 122,39 118,38 122,30 110,21 108,11 105,9 100,13 104,1 99,8 98,16 92,22 87,21 80,13 77,8 72,20 67,25 57,25 51,30 48,30 56,24 60,22 52,17 43,13 34,28 36,36 27,37 26,40 22,37 19,42 13,45 16,38 8,44 3,43 -2,37",
  "-5,50 1,51 0,54 -3,59 -6,57 -3,54",
  "130,31 135,34 141,35 142,40 145,44 141,45 139,37 132,34",
  "95,6 99,4 106,-3 106,-6 101,-3",
  "105,-5 109,-5.5 115,-7 115,-9 108,-9 105,-7.5",
  "109,2 117,7 119,5 117,0 116,-4 110,-3",
  "119,1 125,2 121,-1 123,-5 119,-6 118,-2",
  "115,-7.5 127,-7.5 127,-10.5 115,-10",
  "130,-1 141,-2.5 151,-10 143,-9 138,-8 132,-4",
  "120,18 123,18 126,7 122,7",
  "114,-22 122,-17 131,-12 137,-12 136,-16 142,-11 146,-19 153,-26 150,-37 141,-39 135,-33 129,-32 116,-35",
  "173,-35 178,-38 167,-46 166,-45",
].map((shape) =>
  shape.split(" ").map((pair) => pair.split(",").map(Number))
);

const isLand = (lon: number, lat: number) =>
  lat < -72 ||
  LAND.some((shape) =>
    shape.reduce((inside, [x1, y1], i) => {
      const [x2, y2] = shape[(i + 1) % shape.length];

      const crosses =
        y1 > lat !== y2 > lat &&
        lon < ((x2 - x1) * (lat - y1)) / (y2 - y1) + x1;

      return crosses ? !inside : inside;
    }, false)
  );

const COUNT = 6000;

const points = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / COUNT;
  const r = Math.sqrt(1 - y * y);
  const a = i * Math.PI * (3 - Math.sqrt(5));

  return [
    Math.cos(a) * r,
    y,
    Math.sin(a) * r,
  ] as const;
}).filter(([x, y, z]) =>
  isLand(
    (Math.atan2(x, z) * 180) / Math.PI,
    (Math.asin(-y) * 180) / Math.PI
  )
);

export default function Orb({
  className = "",
}: {
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", {
      alpha: true,
      desynchronized: true,
    });

    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const mobile = window.matchMedia("(max-width: 480px)");

    let size = 0;
    let color = "";
    let raf = 0;
    let last = 0;
    let visible = false;
    let disposed = false;

    let stride = 1;

    const readColor = () => {
      color = getComputedStyle(
        document.documentElement
      )
        .getPropertyValue("--accent-rgb")
        .trim();

      if (!color) color = "196 245 106";
    };

    const project = (
      x: number,
      y: number,
      z: number,
      c: number,
      R: number
    ) => {
      const k = 3.2 / (3.2 - z);

      return {
        x: c + x * R * k,
        y: c + y * R * k,
        z,
        k,
      };
    };

    const draw = (t: number) => {
      if (disposed || size <= 0) return;

      last = t;

      const c = size / 2;
      const R = size * 0.34;

      const spin = -2.06 + t * 0.00025 + window.scrollY * 0.002;

      const cosSpin = Math.cos(spin);
      const sinSpin = Math.sin(spin);

      const cosT = Math.cos(-0.3);
      const sinT = Math.sin(-0.3);

      ctx.clearRect(0, 0, size, size);

      // Outer glow
      const glow = ctx.createRadialGradient(
        c - R * 0.35,
        c - R * 0.35,
        0,
        c,
        c,
        R
      );

      glow.addColorStop(0, `rgb(${color} / .2)`);
      glow.addColorStop(1, `rgb(${color} / .04)`);

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(c, c, R, 0, Math.PI * 2);
      ctx.fill();

      // Ocean sphere
      const ocean = ctx.createRadialGradient(
        c - R * 0.4,
        c - R * 0.4,
        0,
        c,
        c,
        R * 1.05
      );

      ocean.addColorStop(0, `rgb(${color} / .18)`);
      ocean.addColorStop(1, `rgb(${color} / .05)`);

      ctx.fillStyle = ocean;
      ctx.strokeStyle = `rgb(${color} / .25)`;
      ctx.lineWidth = 1;

      ctx.beginPath();
      ctx.arc(c, c, R * 1.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Land particles
      for (let i = 0; i < points.length; i += stride) {
        const [x, y, z] = points[i];

        const rx = x * cosSpin + z * sinSpin;
        const rz = z * cosSpin - x * sinSpin;

        const p = project(
          rx,
          y * cosT - rz * sinT,
          y * sinT + rz * cosT,
          c,
          R
        );

        const front = p.z > 0.3;

        ctx.fillStyle = `rgb(${color} / ${
          front ? 0.35 + p.z * 0.6 : 0.08
        })`;

        ctx.beginPath();
        ctx.arc(
          p.x,
          p.y,
          size * 0.0028 * p.k,
          0,
          Math.PI * 2
        );

        ctx.fill();
      }
    };

    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const loop = (t: number) => {
      raf = 0;

      if (
        disposed ||
        !visible ||
        document.visibilityState !== "visible"
      ) {
        return;
      }

      draw(t);

      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (
        disposed ||
        !visible ||
        document.visibilityState !== "visible"
      ) {
        return;
      }

      if (reducedMotion.matches) {
        stop();
        draw(0);
        return;
      }

      if (!raf) {
        raf = requestAnimationFrame(loop);
      }
    };

    const resize = () => {
      if (disposed) return;

      size = canvas.clientWidth;

      if (!size) return;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        mobile.matches ? 1.25 : 1.75
      );

      const pixelSize = Math.round(size * dpr);

      if (
        canvas.width !== pixelSize ||
        canvas.height !== pixelSize
      ) {
        canvas.width = pixelSize;
        canvas.height = pixelSize;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fewer particles on smaller screens
      stride = size < 220 ? 3 : size < 360 ? 2 : 1;

      draw(last);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        start();
      } else {
        stop();
      }
    };

    const onMotionChange = () => {
      if (reducedMotion.matches) {
        stop();
        draw(0);
      } else {
        start();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;

      if (visible) {
        start();
      } else {
        stop();
      }
    });

    const resizeObserver = new ResizeObserver(resize);

    const themeObserver = new MutationObserver(() => {
      readColor();
      draw(last);
    });

    readColor();
    resize();

    observer.observe(canvas);
    resizeObserver.observe(canvas);

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    document.addEventListener(
      "visibilitychange",
      onVisibilityChange
    );

    reducedMotion.addEventListener("change", onMotionChange);
    mobile.addEventListener("change", resize);

    return () => {
      disposed = true;

      stop();

      observer.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();

      document.removeEventListener(
        "visibilitychange",
        onVisibilityChange
      );

      reducedMotion.removeEventListener(
        "change",
        onMotionChange
      );

      mobile.removeEventListener("change", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className={`aspect-square ${className}`}
      aria-hidden="true"
    />
  );
}

import { useEffect, useRef } from "react";
import { orbIcons } from "@/data/orbIcons";
import { COLORS } from "./OrbTech";
import "./floating.css";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => n * n * (3 - 2 * n);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Di belakang konten: logo berkeliaran lalu bersatu jadi bola mulai "Projects I've built".
export default function FloatingOrb() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(box.children) as HTMLElement[];
    const n = items.length;
    // Titik tersebar rata di permukaan bola (spiral Fibonacci).
    const sphere = items.map((_, i) => {
      const y = 1 - (2 * (i + 0.5)) / n;
      const r = Math.sqrt(1 - y * y);
      const a = i * Math.PI * (3 - Math.sqrt(5));
      return [Math.cos(a) * r, y, Math.sin(a) * r] as const;
    });
    let raf = 0;

    const update = (time: number) => {
      raf = 0;
      const vw = document.documentElement.clientWidth;
      const vh = innerHeight;
      // Hilang total di Selected Work, muncul lagi saat "Projects I've built" masuk layar.
      const list = document.getElementById("project-list");
      const top = list ? list.getBoundingClientRect().top : vh;
      const appear = ease(clamp((vh - top) / (vh * 0.3)));
      box.style.visibility = appear ? "visible" : "hidden";
      if (!appear || document.hidden) return;

      const gather = clamp((vh * 0.8 - top) / (vh * 0.8));

      // Pencar di About Me, lalu bersatu lagi di What I Do.
      const passed = (id: string, at: number) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect ? ease(clamp((vh * at - rect.top) / (vh * 0.25))) : 0;
      };
      const scatter = passed("about", 0.6) * (1 - passed("services", 0.45));
      const max = Math.max(1, document.documentElement.scrollHeight - vh);

      // Bola: melayang kiri-kanan sambil turun mengikuti scroll.
      const radius = vw >= 900 ? 64 : 48;
      let cx = mix(radius + 24, vw - radius - 24, 0.5 + 0.5 * Math.cos(scrollY / 600));
      let cy = vh * (0.45 + 0.35 * clamp(scrollY / max));

      if (vw >= 768) {
        // Layar lebar: berhenti di bawah judul kontak.
        const stop = document.getElementById("orb-stop")?.getBoundingClientRect();
        if (stop) {
          const d = ease(clamp((vh - stop.top) / (stop.height + 40)));
          cx = mix(cx, stop.left + stop.width / 2, d);
          cy = mix(cy, stop.top + stop.height / 2, d);
        }
      } else {
        // HP: berhenti di pojok kanan bawah saat halaman hampir habis.
        const d = ease(clamp(1 - (max - scrollY) / (vh * 0.5)));
        cx = mix(cx, vw - radius - 20, d);
        cy = mix(cy, vh - radius - 24, d);
      }
      const spin = time * 0.0006 + scrollY * 0.003;

      items.forEach((el, i) => {
        // Fase mencari: tiap logo punya lintasan acak sendiri.
        const wx = vw * (0.5 + 0.42 * Math.sin(time * 0.0004 * (1 + (i % 3) * 0.3) + i * 2.4));
        const wy = vh * (0.5 + 0.36 * Math.cos(time * 0.0003 * (1 + (i % 4) * 0.2) + i * 1.7));

        const [x, y, z] = sphere[i];
        const rx = x * Math.cos(spin) + z * Math.sin(spin);
        const rz = z * Math.cos(spin) - x * Math.sin(spin);

        // Bersatu satu per satu, bukan serentak.
        const g = ease(clamp(gather * 1.6 - (i / n) * 0.6)) * (1 - scatter);
        const px = mix(wx, cx + rx * radius, g);
        const py = mix(wy, cy + y * radius, g);

        el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) scale(${mix(0.8, 0.7 + rz * 0.2, g)})`;
        el.style.opacity = String(appear * mix(0.35, 0.65 + rz * 0.35, g));
        el.style.zIndex = String(Math.round(rz * 10) + 10);
      });

      raf = requestAnimationFrame(update);
    };

    const start = () => { raf ||= requestAnimationFrame(update); };
    start();
    addEventListener("scroll", start, { passive: true });
    addEventListener("resize", start);
    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", start);
      removeEventListener("resize", start);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return (
    <div ref={ref} className="logo-swarm" aria-hidden="true">
      {orbIcons.map((icon) => (
        <span key={icon.name} className="orb-tech__item" style={{ color: COLORS[icon.name] }}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d={icon.path} />
          </svg>
        </span>
      ))}
    </div>
  );
}

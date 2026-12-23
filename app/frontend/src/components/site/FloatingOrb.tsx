import { useEffect, useRef } from "react";
import Orb from "./Orb";
import "./floating.css";

// Bola kecil yang melayang mengikuti scroll. Disembunyikan di section layanan (sudah punya bola sendiri).
export default function FloatingOrb() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = scrollY;
      const travel = innerWidth - el.offsetWidth - 16;
      const x = 8 + travel * (0.5 + 0.5 * Math.cos(y / 600));
      const top = innerHeight * (0.35 + 0.2 * Math.sin(y / 450));
      el.style.transform = `translate3d(${x}px, ${top}px, 0)`;

      const box = document.getElementById("services")?.getBoundingClientRect();
      const inServices = !!box && box.top < innerHeight * 0.7 && box.bottom > innerHeight * 0.3;
      el.style.opacity = y < innerHeight * 0.6 || inServices ? "0" : "";
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="floating-orb" aria-hidden="true">
      <Orb className="floating-orb__canvas" />
    </div>
  );
}

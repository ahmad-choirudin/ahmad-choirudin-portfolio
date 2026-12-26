import { useEffect } from "react";

// --lit: 0 (gelap) sampai 1 (tersinari), mengikuti naiknya kartu berikutnya.
export function useStackPast() {
  useEffect(() => {
    const update = () => {
      document.querySelectorAll<HTMLElement>(".stack-card, .hp-item").forEach((el) => {
        const next = el.nextElementSibling;
        if (!next) return;
        const dist = next.getBoundingClientRect().top - el.getBoundingClientRect().top;
        const lit = Math.min(1, Math.max(0, 1 - (dist - 36) / el.offsetHeight));
        el.style.setProperty("--lit", lit.toFixed(3));
      });
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
}

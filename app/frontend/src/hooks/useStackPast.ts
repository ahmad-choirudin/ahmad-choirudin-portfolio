import { useEffect } from "react";

// Tandai kartu yang sudah tertimpa kartu berikutnya.
export function useStackPast() {
  useEffect(() => {
    const update = () => {
      document.querySelectorAll<HTMLElement>(".stack-card, .hp-item").forEach((el) => {
        const next = el.nextElementSibling;
        const past = !!next && next.getBoundingClientRect().top - el.getBoundingClientRect().top < el.offsetHeight * 0.4;
        el.toggleAttribute("data-past", past);
      });
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
}

import { useEffect, useRef } from "react";

export function useWorkDeck() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const cards = Array.from(ref.current?.children ?? []) as HTMLElement[];
      cards.forEach((card, i) => {
        
        const top = Math.min(80 + i * 12, window.innerHeight - card.offsetHeight - 8);
        card.style.top = `${top}px`;
        const next = cards[i + 1];
        const covered = next
          ? (card.getBoundingClientRect().top + card.offsetHeight - next.getBoundingClientRect().top) / card.offsetHeight
          : 0;
        card.style.setProperty("--p", String(Math.min(1, Math.max(0, covered))));
      });
    };
    const schedule = () => {
      raf ||= requestAnimationFrame(update);
    };
    const ro = new ResizeObserver(schedule);
    if (ref.current) ro.observe(ref.current);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  });

  return ref;
}

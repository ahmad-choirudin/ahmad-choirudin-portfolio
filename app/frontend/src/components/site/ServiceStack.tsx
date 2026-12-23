import { t } from "@/i18n";
import { useEffect, useRef, useState } from "react";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { services } from "@/data/services";
import "./service-stack.css";

export default function ServiceStack() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  // Tab aktif = kartu terakhir yang sudah mendekati posisi "menempel".
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const cards = Array.from(list.current?.children ?? []) as HTMLElement[];
      let current = 0;
      cards.forEach((card, i) => {
        const stickAt = parseFloat(getComputedStyle(card).top) || 0;
        if (card.getBoundingClientRect().top <= stickAt + innerHeight * 0.25) current = i;
      });
      setActive(current);
    };
    const schedule = () => { raf ||= requestAnimationFrame(update); };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  // offsetTop elemen sticky berubah saat menempel, jadi posisi asli dihitung dari tinggi kartu.
  const goTo = (index: number) => {
    const el = list.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const gap = parseFloat(getComputedStyle(el).rowGap) || 0;
    const before = cards.slice(0, index).reduce((sum, c) => sum + c.offsetHeight + gap, 0);
    const stickAt = parseFloat(getComputedStyle(cards[index]).top) || 0;
    scrollTo({ top: el.getBoundingClientRect().top + scrollY + before - stickAt });
  };

  return (
    <Section id="services">
      <SectionHeading eyebrow="Services" title="What I Do" />

      <div className="stack">
        <div className="stack-side">
          <div className="stack-tabs" role="group" aria-label="Choose a service">
            {services.map((s, i) => (
              <button key={s.tab} type="button" onClick={() => goTo(i)} aria-pressed={active === i}>
                <small>{String(i + 1).padStart(2, "0")}</small>
                {s.tab}
              </button>
            ))}
          </div>
          <div className="stack-arrows">
            <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous service">←</button>
            <span>{t("Scroll or choose a service")}</span>
            <button type="button" onClick={() => goTo(active + 1)} disabled={active === services.length - 1} aria-label="Next service">→</button>
          </div>
        </div>

        <ol ref={list} className="stack-list">
          {services.map((s, i) => (
            <li key={s.tab} className="stack-card" style={{ "--n": i } as React.CSSProperties}>
              <p className="stack-label">{t(s.label)}</p>
              <h3>{t(s.title)}</h3>
              <ul>
                {s.items.map((item) => (
                  <li key={item}>{t(item)}</li>
                ))}
              </ul>
              <a href={s.href}>{t(s.cta)} <span aria-hidden="true">↗</span></a>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

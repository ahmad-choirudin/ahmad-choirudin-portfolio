import { t } from "@/i18n";
import { useRef, useState } from "react";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { services } from "@/data/services";
import "./service-stack.css";

const SHOTS = [0, 3, 4, 1];
const POSITIONS = ["is-front", "is-next", "is-back", "is-prev"];

export default function ServiceStack() {
  const [active, setActive] = useState(0);
  const startX = useRef(0);
  const swiped = useRef(false);
  const total = services.length;
  const go = (i: number) => setActive((i + total) % total);

  return (
    <Section id="services">
      <SectionHeading eyebrow="Services" title="What I Do" />

      <ol
        className="svc-stage"
        onPointerDown={(e) => { startX.current = e.clientX; swiped.current = false; }}
        onPointerUp={(e) => {
          const moved = e.clientX - startX.current;
          if (Math.abs(moved) < 40) return;
          swiped.current = true;
          go(active + (moved < 0 ? 1 : -1));
        }}
      >
        {services.map((s, i) => {
          const front = i === active;
          return (
            <li
              key={s.tab}
              className={`svc-card ${POSITIONS[(i - active + total) % total]}`}
              onClick={() => { if (!swiped.current && !front) go(i); }}
            >
              <div className="svc-body">
                <p className="svc-label">{t(s.label)}</p>
                <h3>{t(s.title)}</h3>
                <ul>
                  {s.items.map((item) => (
                    <li key={item}>{t(item)}</li>
                  ))}
                </ul>
                <a href={s.href} tabIndex={front ? 0 : -1} onClick={(e) => { if (swiped.current) e.preventDefault(); }}>
                  {t(s.cta)} <span aria-hidden="true">↗</span>
                </a>
              </div>
              <img src={`/hero-wall/${SHOTS[i % SHOTS.length]}.webp`} alt="" loading="lazy" draggable={false} />
            </li>
          );
        })}
      </ol>

      <div className="svc-nav">
        <button type="button" onClick={() => go(active - 1)} aria-label={t("Previous")}>←</button>
        <span aria-live="polite">{t(services[active].tab)} · {active + 1}/{total}</span>
        <button type="button" onClick={() => go(active + 1)} aria-label={t("Next")}>→</button>
      </div>
    </Section>
  );
}

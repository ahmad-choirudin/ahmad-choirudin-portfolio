import { useEffect, useRef, useState } from "react";
import { t } from "@/i18n";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { services } from "@/data/services";
import "./service-stack.css";

function FolderShape() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    const card = svg?.parentElement;
    if (!svg || !card) return;
    const ro = new ResizeObserver(() => {
      const W = card.offsetWidth, H = card.offsetHeight, a = W * 0.17, b = W * 0.68;
      const d = `M1 22Q1 10 13 10H${a - 8}C${a} 10 ${a + 2} 1 ${a + 12} 1H${b}C${b + 14} 1 ${b + 18} 28 ${b + 34} 28H${W - 18}Q${W - 5} 28 ${W - 4} 41L${W - 1} ${H - 15}Q${W - 1} ${H - 1} ${W - 15} ${H - 1}H15Q2 ${H - 1} 2 ${H - 14}Z`;
      svg.querySelectorAll("path").forEach((p) => p.setAttribute("d", d));
    });
    ro.observe(card);
    return () => ro.disconnect();
  }, []);

  return (
    <svg ref={ref} className="folder-shape" aria-hidden="true">
      <path className="folder-base" />
      <path fill="url(#folder-ripple)" />
    </svg>
  );
}

export default function ServiceStack() {
  const [current, setCurrent] = useState(0);
  const [leaving, setLeaving] = useState(-1);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const total = services.length;

  useEffect(() => {
    if (leaving >= 0) buttons.current[current]?.focus({ preventScroll: true });
  }, [current, leaving]);

  const next = () => {
    setLeaving(current);
    setCurrent((current + 1) % total);
  };

  return (
    <Section id="services">
      <SectionHeading eyebrow="Services" title="What I Do" />

      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <radialGradient id="folder-ripple" gradientUnits="userSpaceOnUse" cx="100%" cy="100%" r="12" spreadMethod="repeat">
          <stop offset=".86" className="folder-wave" stopOpacity="0" />
          <stop offset=".92" className="folder-wave" stopOpacity=".13" />
          <stop offset="1" className="folder-wave" stopOpacity="0" />
        </radialGradient>
      </svg>

      <ol className="folders">
        {services.map((s, i) => {
          const position = (i - current + total) % total;
          return (
            <li
              key={s.tab}
              className={`folder${position === 0 ? " is-front" : ""}${leaving === i ? " is-leaving" : ""}`}
              style={{ "--p": position } as React.CSSProperties}
            >
              <FolderShape />
              <span className="folder-tab">{String(i + 1).padStart(2, "0")} · {t(s.tab)}</span>
              <div className="folder-head">
                <h3 className="font-display">{t(s.title)}</h3>
                <button ref={(el) => { buttons.current[i] = el; }} type="button" aria-label="Next folder" onClick={next}>+</button>
              </div>
              <div className="folder-body">
                <p className="folder-label">{t(s.label)}</p>
                <ul>{s.items.map((item) => <li key={item}>{t(item)}</li>)}</ul>
                <a href={s.href}>{t(s.cta)} <span aria-hidden="true">↗</span></a>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

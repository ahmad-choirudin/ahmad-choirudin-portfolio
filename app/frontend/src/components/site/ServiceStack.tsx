import { t } from "@/i18n";
import { useState } from "react";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { services } from "@/data/services";
import "./service-stack.css";

export default function ServiceStack() {
  const [open, setOpen] = useState(services.length - 1);

  return (
    <Section id="services">
      <SectionHeading eyebrow="Services" title="What I Do" />

      <ol className="drawer">
        {services.map((s, i) => (
          <li key={s.tab} data-reveal={i % 2 === 0 ? "left" : "right"} className={`drawer-item${open === i ? " is-open" : ""}`} style={{ "--n": i } as React.CSSProperties}>
            <button type="button" aria-expanded={open === i} aria-controls={`service-${i}`} onClick={() => setOpen(i)}>
              <span className="drawer-tab">{String(i + 1).padStart(2, "0")} · {t(s.tab)}</span>
              <span className="drawer-head">
                <span>{t(s.title)}</span>
                <span aria-hidden="true">{open === i ? "−" : "+"}</span>
              </span>
            </button>
            <div id={`service-${i}`} className="drawer-panel">
              <div>
                <p className="drawer-label">{t(s.label)}</p>
                <ul>
                  {s.items.map((item) => (
                    <li key={item}>{t(item)}</li>
                  ))}
                </ul>
                <a href={s.href}>{t(s.cta)} <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

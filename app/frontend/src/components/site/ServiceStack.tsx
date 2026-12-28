import { useEffect, useRef } from "react";
import { CodeIcon, GlobeIcon, UsersThreeIcon } from "@phosphor-icons/react";
import { t } from "@/i18n";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { services } from "@/data/services";
import "./service-stack.css";

function ChipIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <rect x="5" y="5" width="14" height="14" rx="2" />
      <path d="M9 2v3M12 2v3M15 2v3M9 19v3M12 19v3M15 19v3M2 9h3M2 12h3M2 15h3M19 9h3M19 12h3M19 15h3" />
      <text x="12" y="14.6" textAnchor="middle" fontSize="7" fontWeight="600" fill="currentColor" stroke="none">AI</text>
    </svg>
  );
}

const ICONS = {
  Web3: <GlobeIcon weight="light" />,
  Frontend: <CodeIcon weight="light" />,
  Community: <UsersThreeIcon weight="light" />,
  "AI Data": <ChipIcon />,
};

function FolderShape() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    const card = svg?.parentElement;
    if (!svg || !card) return;
    const ro = new ResizeObserver(() => {
      const W = card.offsetWidth, H = card.offsetHeight, a = W * 0.15, b = W * 0.72;
      svg.querySelector("path")?.setAttribute(
        "d",
        `M1 15Q1 7 10 7H${a}L${a + 10} 1H${b}Q${b + 8} 1 ${b + 14} 7L${b + 30} 24H${W - 12}Q${W - 2} 24 ${W - 1} 34V${H - 11}Q${W - 1} ${H - 1} ${W - 12} ${H - 1}H13Q1 ${H - 1} 1 ${H - 13}Z`,
      );
    });
    ro.observe(card);
    return () => ro.disconnect();
  }, []);

  return (
    <svg ref={ref} className="folder-shape" aria-hidden="true">
      <path fill="url(#folder-fill)" />
    </svg>
  );
}

export default function ServiceStack() {
  return (
    <Section id="services">
      <SectionHeading eyebrow="Services" title="What I Do" />

      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <linearGradient id="folder-fill" x1="0" y1="0" x2="1" y2="1">
          <stop className="folder-stop-a" />
          <stop offset=".35" className="folder-stop-b" />
          <stop offset="1" className="folder-stop-a" />
        </linearGradient>
      </svg>

      <ol className="folders">
        {services.map((s, i) => (
          <li key={s.tab} className="folder">
            <FolderShape />
            <div className="folder-icon" aria-hidden="true">{ICONS[s.tab as keyof typeof ICONS]}</div>
            <div>
              <span className="text-xs font-semibold text-muted">{String(i + 1).padStart(2, "0")} · {t(s.tab)}</span>
              <h3 className="font-display">{t(s.title)}</h3>
              <p className="folder-label">{t(s.label)}</p>
              <ul>{s.items.map((item) => <li key={item}>{t(item)}</li>)}</ul>
              <a className="folder-btn" href={s.href}>{t(s.cta)} <span aria-hidden="true">↗</span></a>
            </div>
            <a className="folder-go" href={s.href} aria-hidden="true" tabIndex={-1}>→</a>
          </li>
        ))}
      </ol>
    </Section>
  );
}

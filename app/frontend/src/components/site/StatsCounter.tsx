import { useEffect, useRef, useState } from "react";
import { TrophyIcon, UsersThreeIcon } from "@phosphor-icons/react";
import { t } from "@/i18n";
import { certificates } from "../../data/certificate";

const START_YEAR = 2020;
const YEARS = new Date().getFullYear() - START_YEAR;

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    let raf = 0;
    let active = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || !active) return;
        observer.disconnect();

        const start = performance.now();
        const duration = 1400;

        const animate = (now: number) => {
          if (!active) return;
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(to * eased));
          if (progress < 1) raf = requestAnimationFrame(animate);
          else setValue(to);
        };

        raf = requestAnimationFrame(animate);
      },
      { threshold: 0.4 },
    );

    observer.observe(el);

    return () => {
      active = false;
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, reduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {reduced ? to : value}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  const stats = [
    { to: certificates.length, suffix: "", label: t("Certificates earned"), Icon: TrophyIcon },
    { to: YEARS, suffix: "+", label: t("Years in communities"), Icon: UsersThreeIcon },
  ];

  return (
    <dl className="grid gap-3">
      {stats.map(({ to, suffix, label, Icon }) => (
        <div key={label} className="flex items-center gap-5 rounded-2xl border border-line bg-card px-5 py-4">
          <Icon size={36} aria-hidden="true" />
          <div className="flex flex-col">
            <dt className="order-2 text-sm text-muted">{label}</dt>
            <dd className="font-display text-3xl font-semibold text-fg">
              <Count to={to} suffix={suffix} />
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

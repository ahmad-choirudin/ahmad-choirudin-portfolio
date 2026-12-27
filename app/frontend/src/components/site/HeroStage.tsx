import { useEffect, useRef, type CSSProperties } from "react";
import { t } from "@/i18n";
import { site } from "@/data/site";
import "./hero-stage.css";

function Panel({ name, className, depth = 0 }: { name: string; className: string; depth?: number }) {
  return (
    <div className={`hs-panel ${className}`} style={{ "--d": depth } as CSSProperties}>
      <b>{name}</b>
      <div className="hs-view">
        <div className="hs-track">
          {[2, 0, 2, 0, 2, 0, 2, 0].map((n, i) => (
            <img key={i} src={`/hero-wall/${n}.webp`} alt="" draggable={false} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HeroStage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current?.closest("section");
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = Math.min(1, Math.max(0, scrollY / root.offsetHeight));
      root.style.setProperty("--r", String(r));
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

  return (
    <div ref={ref} className="hs">
      <div className="hs-group">
        <Panel name="Wallet" className="hs-back hs-left" depth={2} />
        <Panel name="Research" className="hs-back hs-right" depth={2} />
        <Panel name="NFT" className="hs-back hs-left hs-rev" depth={1} />
        <Panel name="Market" className="hs-back hs-right hs-rev" depth={1} />
        <Panel name="NFT" className="hs-inner hs-left" />
        <Panel name="Market" className="hs-inner hs-right hs-rev" />

        <svg className="hs-folder" viewBox="0 0 526 290" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0H170L195 22H331L356 0H526V232H400L342 290H20L0 270Z" />
        </svg>
        <div className="hs-photo">
          <div className="hs-rise">
            <img src={site.heroImage} alt={site.name} fetchPriority="high" />
          </div>
        </div>
        <div className="hs-name">
          <strong>CUBBIE</strong>
          <small>{t("Frontend Developer · Indonesia")}</small>
        </div>
      </div>
    </div>
  );
}

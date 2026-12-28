import { useEffect, useRef } from "react";
import { Code, Cube, GithubLogo, LinkedinLogo, TelegramLogo, XLogo, type Icon } from "@phosphor-icons/react";
import { t } from "@/i18n";
import { site } from "@/data/site";
import "./hero-stage.css";

const STARS = [[92, 5], [6, 23], [14, 66], [85, 64]];
const FIGURES = ["7% 8%", "88% 45%", "18% 94%"];
const ICONS = [LinkedinLogo, GithubLogo, XLogo, TelegramLogo]; // urutan sama dengan site.socials
const FOLDER = "M1 9Q1 1 9 1H28Q32 1 35 4Q38 7 43 7H91Q99 7 99 15V123Q99 131 91 131H9Q1 131 1 123Z";
const SIDE = "M1 7Q1 1 7 1H18Q21 1 23 4Q25 7 28 7H43Q49 7 49 13V95Q49 101 43 101H7Q1 101 1 95Z";

function Socials({ className }: { className: string }) {
  return (
    <div className={`hs-socials ${className}`}>
      {site.socials.map((s, i) => {
        const Logo = ICONS[i];
        return (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
            <Logo aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

function Card({ icon: Badge, side }: { icon: Icon; side: "left" | "right" }) {
  return (
    <div className={`hs-card hs-${side}`} aria-hidden="true">
      <svg className="hs-line" viewBox="0 0 50 102" preserveAspectRatio="none"><path d={SIDE} /></svg>
      <div className="hs-info">
        <Badge className="hs-badge" weight="bold" />
        <div className="hs-pics">
          <div className="hs-track">
            {[...FIGURES, ...FIGURES].map((pos, i) => (
              <i key={i} style={{ backgroundPosition: pos }} />
            ))}
          </div>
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
      root.style.setProperty("--r", String(Math.min(1, Math.max(0, scrollY / root.offsetHeight))));
    };
    const schedule = () => { raf ||= requestAnimationFrame(update); };
    update();
    addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <>
      <div className="hs-sky" aria-hidden="true">
        {STARS.map(([x, y], i) => (
          <span key={i} className="hs-star" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `-${i}s` }} />
        ))}
      </div>

      <div ref={ref} className="hs">
        <div className="hs-group">
          <div className="hs-peek hs-left" />
          <div className="hs-peek hs-right" />
          <Card icon={Code} side="left" />
          <Card icon={Cube} side="right" />

          <div className="hs-folder">
            <svg width="0" height="0">
              <clipPath id="hs-clip" clipPathUnits="objectBoundingBox">
                <path d={FOLDER} transform="scale(0.01 0.0075758)" />
              </clipPath>
            </svg>
            <div className="hs-body">
              <div className="hs-photo">
                <img src={site.heroImage} alt={site.name} fetchPriority="high" />
              </div>
              <div className="hs-name">
                <span aria-hidden="true">↗</span>
                <strong>CUBBIE</strong>
                <small>{t("Frontend Developer · Indonesia")}</small>
                <Socials className="hs-in" />
              </div>
            </div>
            <svg className="hs-line" viewBox="0 0 100 132" preserveAspectRatio="none"><path d={FOLDER} /></svg>
          </div>
        </div>
      </div>

      <Socials className="hs-out" />
    </>
  );
}
